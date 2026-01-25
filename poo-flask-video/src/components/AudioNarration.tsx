import React from 'react';
import { Audio, staticFile } from 'remotion';

interface AudioNarrationProps {
  audioFile: string;
  startFrame: number;
  durationInFrames: number;
  volume?: number;
}

/**
 * Componente para reproducir audio de narración sincronizado con el video
 *
 * @param audioFile - Nombre del archivo en public/audio/ (ej: 'act1_hook.mp3')
 * @param startFrame - Frame donde empieza el audio
 * @param durationInFrames - Duración del audio en frames
 * @param volume - Volumen (0.0 a 1.0), default 1.0
 */
export const AudioNarration: React.FC<AudioNarrationProps> = ({
  audioFile,
  startFrame,
  durationInFrames,
  volume = 1.0,
}) => {
  return (
    <Audio
      src={staticFile(`audio/${audioFile}`)}
      startFrom={0}
      endAt={durationInFrames}
      volume={volume}
      // Opcional: ajustar la velocidad de reproducción si es necesario
      // playbackRate={1.0}
    />
  );
};
