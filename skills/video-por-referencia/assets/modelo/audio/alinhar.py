# -*- coding: utf-8 -*-
# alinha o texto do roteiro aos tempos do whisperx: alinhar.py whisper.json texto.txt saida.json (uma frase por linha)
import json, re, sys, difflib, unicodedata
d = json.load(open(sys.argv[1]))
w = [[x["word"], x.get("start"), x.get("end")] for s in d["segments"] for x in s["words"]]
blocos = [l.split() for l in open(sys.argv[2], encoding="utf-8").read().split("\n") if l.strip()]
norm = lambda s: re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", s.lower()))
alvo = [t for b in blocos for t in b]
sm = difflib.SequenceMatcher(a=[norm(t) for t in alvo], b=[norm(x[0]) for x in w], autojunk=False)
tempo = [None] * len(alvo)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == "equal" or (tag == "replace" and i2 - i1 == j2 - j1):
        for i, j in zip(range(i1, i2), range(j1, j2)):
            if w[j][1] is not None: tempo[i] = [w[j][1], w[j][2]]
    elif tag == "replace":
        ws = [x for x in w[j1:j2] if x[1] is not None]
        if ws:
            a, b = ws[0][1], ws[-1][2]; p = (b - a) / (i2 - i1)
            for k, i in enumerate(range(i1, i2)): tempo[i] = [a + k * p, a + (k + 1) * p]
for i in range(len(alvo)):
    if tempo[i] is None:
        ant = tempo[i - 1][1] if i else 0
        j = i
        while j < len(alvo) and tempo[j] is None: j += 1
        prox = tempo[j][0] if j < len(alvo) else ant + 0.4 * (j - i)
        p = max(prox - ant, 0.1 * (j - i)) / (j - i)
        for k, m in enumerate(range(i, j)): tempo[m] = [ant + k * p, ant + (k + 1) * p]
out, k = [], 0
for b in blocos:
    out.append([[t, round(tempo[k + i][0], 2), round(tempo[k + i][1], 2)] for i, t in enumerate(b)]); k += len(b)
json.dump(out, open(sys.argv[3], "w"), ensure_ascii=False)
for b in out: print(b[0][1], b[-1][2], " ".join(x[0] for x in b))
