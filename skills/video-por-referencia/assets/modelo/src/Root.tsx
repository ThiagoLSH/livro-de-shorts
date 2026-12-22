import React from "react";
import { Composition } from "remotion";
import { Exemplo, EXEMPLO_FRAMES } from "./videos/exemplo/Exemplo";
// cada vídeo novo: uma pasta em src/videos/ e uma linha aqui
export const Root: React.FC = () => (
  <>
    <Composition id="Exemplo" component={Exemplo} durationInFrames={EXEMPLO_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
