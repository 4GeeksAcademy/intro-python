import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { Act1_Introduction } from './scenes/Act1_Introduction';
import { Act2_Practice } from './scenes/Act2_Practice';
import { Act3_Conclusion } from './scenes/Act3_Conclusion';
import { AudioNarration } from './components/AudioNarration';
import { BackgroundMusic } from './components/BackgroundMusic';
import { TIMINGS } from './data/timings';
import { AUDIO_TIMINGS, BACKGROUND_MUSIC } from './data/audioTimings';

export const Video: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Música de fondo opcional */}
      {BACKGROUND_MUSIC.enabled && (
        <BackgroundMusic
          musicFile={BACKGROUND_MUSIC.file}
          volume={BACKGROUND_MUSIC.volume}
          startFrame={BACKGROUND_MUSIC.startFrame}
          endFrame={BACKGROUND_MUSIC.endFrame}
        />
      )}

      {/* ===== AUDIO NARRACIÓN ===== */}

      {/* Acto 1 - Audio clips */}
      <Sequence from={AUDIO_TIMINGS.act1.hook.startFrame}>
        <AudioNarration
          audioFile={AUDIO_TIMINGS.act1.hook.file}
          startFrame={AUDIO_TIMINGS.act1.hook.startFrame}
          durationInFrames={AUDIO_TIMINGS.act1.hook.duration}
          volume={AUDIO_TIMINGS.act1.hook.volume}
        />
      </Sequence>

      <Sequence from={AUDIO_TIMINGS.act1.claseConcept.startFrame}>
        <AudioNarration
          audioFile={AUDIO_TIMINGS.act1.claseConcept.file}
          startFrame={AUDIO_TIMINGS.act1.claseConcept.startFrame}
          durationInFrames={AUDIO_TIMINGS.act1.claseConcept.duration}
          volume={AUDIO_TIMINGS.act1.claseConcept.volume}
        />
      </Sequence>

      <Sequence from={AUDIO_TIMINGS.act1.encapsulacion.startFrame}>
        <AudioNarration
          audioFile={AUDIO_TIMINGS.act1.encapsulacion.file}
          startFrame={AUDIO_TIMINGS.act1.encapsulacion.startFrame}
          durationInFrames={AUDIO_TIMINGS.act1.encapsulacion.duration}
          volume={AUDIO_TIMINGS.act1.encapsulacion.volume}
        />
      </Sequence>

      <Sequence from={AUDIO_TIMINGS.act1.herencia.startFrame}>
        <AudioNarration
          audioFile={AUDIO_TIMINGS.act1.herencia.file}
          startFrame={AUDIO_TIMINGS.act1.herencia.startFrame}
          durationInFrames={AUDIO_TIMINGS.act1.herencia.duration}
          volume={AUDIO_TIMINGS.act1.herencia.volume}
        />
      </Sequence>

      <Sequence from={AUDIO_TIMINGS.act1.polimorfismo.startFrame}>
        <AudioNarration
          audioFile={AUDIO_TIMINGS.act1.polimorfismo.file}
          startFrame={AUDIO_TIMINGS.act1.polimorfismo.startFrame}
          durationInFrames={AUDIO_TIMINGS.act1.polimorfismo.duration}
          volume={AUDIO_TIMINGS.act1.polimorfismo.volume}
        />
      </Sequence>

      <Sequence from={AUDIO_TIMINGS.act1.abstraccion.startFrame}>
        <AudioNarration
          audioFile={AUDIO_TIMINGS.act1.abstraccion.file}
          startFrame={AUDIO_TIMINGS.act1.abstraccion.startFrame}
          durationInFrames={AUDIO_TIMINGS.act1.abstraccion.duration}
          volume={AUDIO_TIMINGS.act1.abstraccion.volume}
        />
      </Sequence>

      {/* Acto 2 - Audio clips */}
      <Sequence from={AUDIO_TIMINGS.act2.presentacion.startFrame}>
        <AudioNarration
          audioFile={AUDIO_TIMINGS.act2.presentacion.file}
          startFrame={AUDIO_TIMINGS.act2.presentacion.startFrame}
          durationInFrames={AUDIO_TIMINGS.act2.presentacion.duration}
          volume={AUDIO_TIMINGS.act2.presentacion.volume}
        />
      </Sequence>

      <Sequence from={AUDIO_TIMINGS.act2.claseUsuarios.startFrame}>
        <AudioNarration
          audioFile={AUDIO_TIMINGS.act2.claseUsuarios.file}
          startFrame={AUDIO_TIMINGS.act2.claseUsuarios.startFrame}
          durationInFrames={AUDIO_TIMINGS.act2.claseUsuarios.duration}
          volume={AUDIO_TIMINGS.act2.claseUsuarios.volume}
        />
      </Sequence>

      <Sequence from={AUDIO_TIMINGS.act2.flaskSetup.startFrame}>
        <AudioNarration
          audioFile={AUDIO_TIMINGS.act2.flaskSetup.file}
          startFrame={AUDIO_TIMINGS.act2.flaskSetup.startFrame}
          durationInFrames={AUDIO_TIMINGS.act2.flaskSetup.duration}
          volume={AUDIO_TIMINGS.act2.flaskSetup.volume}
        />
      </Sequence>

      <Sequence from={AUDIO_TIMINGS.act2.getEndpoints.startFrame}>
        <AudioNarration
          audioFile={AUDIO_TIMINGS.act2.getEndpoints.file}
          startFrame={AUDIO_TIMINGS.act2.getEndpoints.startFrame}
          durationInFrames={AUDIO_TIMINGS.act2.getEndpoints.duration}
          volume={AUDIO_TIMINGS.act2.getEndpoints.volume}
        />
      </Sequence>

      <Sequence from={AUDIO_TIMINGS.act2.postEndpoint.startFrame}>
        <AudioNarration
          audioFile={AUDIO_TIMINGS.act2.postEndpoint.file}
          startFrame={AUDIO_TIMINGS.act2.postEndpoint.startFrame}
          durationInFrames={AUDIO_TIMINGS.act2.postEndpoint.duration}
          volume={AUDIO_TIMINGS.act2.postEndpoint.volume}
        />
      </Sequence>

      <Sequence from={AUDIO_TIMINGS.act2.putDelete.startFrame}>
        <AudioNarration
          audioFile={AUDIO_TIMINGS.act2.putDelete.file}
          startFrame={AUDIO_TIMINGS.act2.putDelete.startFrame}
          durationInFrames={AUDIO_TIMINGS.act2.putDelete.duration}
          volume={AUDIO_TIMINGS.act2.putDelete.volume}
        />
      </Sequence>

      <Sequence from={AUDIO_TIMINGS.act2.demo.startFrame}>
        <AudioNarration
          audioFile={AUDIO_TIMINGS.act2.demo.file}
          startFrame={AUDIO_TIMINGS.act2.demo.startFrame}
          durationInFrames={AUDIO_TIMINGS.act2.demo.duration}
          volume={AUDIO_TIMINGS.act2.demo.volume}
        />
      </Sequence>

      {/* Acto 3 - Audio clips */}
      <Sequence from={AUDIO_TIMINGS.act3.recap.startFrame}>
        <AudioNarration
          audioFile={AUDIO_TIMINGS.act3.recap.file}
          startFrame={AUDIO_TIMINGS.act3.recap.startFrame}
          durationInFrames={AUDIO_TIMINGS.act3.recap.duration}
          volume={AUDIO_TIMINGS.act3.recap.volume}
        />
      </Sequence>

      <Sequence from={AUDIO_TIMINGS.act3.cta.startFrame}>
        <AudioNarration
          audioFile={AUDIO_TIMINGS.act3.cta.file}
          startFrame={AUDIO_TIMINGS.act3.cta.startFrame}
          durationInFrames={AUDIO_TIMINGS.act3.cta.duration}
          volume={AUDIO_TIMINGS.act3.cta.volume}
        />
      </Sequence>

      {/* ===== ESCENAS VISUALES ===== */}

      {/* Acto 1: Introducción POO (0-120s = 0-3600 frames) */}
      <Sequence
        from={TIMINGS.act1.start}
        durationInFrames={TIMINGS.act1.end - TIMINGS.act1.start}
      >
        <Act1_Introduction />
      </Sequence>

      {/* Acto 2: Práctica Flask (120-285s = 3600-8550 frames) */}
      <Sequence
        from={TIMINGS.act2.start}
        durationInFrames={TIMINGS.act2.end - TIMINGS.act2.start}
      >
        <Act2_Practice />
      </Sequence>

      {/* Acto 3: Conclusión (285-300s = 8550-9000 frames) */}
      <Sequence
        from={TIMINGS.act3.start}
        durationInFrames={TIMINGS.act3.end - TIMINGS.act3.start}
      >
        <Act3_Conclusion />
      </Sequence>
    </AbsoluteFill>
  );
};
