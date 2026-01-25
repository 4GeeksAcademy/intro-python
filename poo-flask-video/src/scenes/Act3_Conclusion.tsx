import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { AnimatedList } from '../components/AnimatedList';
import { TIMINGS } from '../data/timings';
import { theme } from '../styles/theme';

export const Act3_Conclusion: React.FC = () => {
  const { act3 } = TIMINGS;

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.background }}>
      {/* Segmento 3.1: Recap Visual (285-295s) */}
      <Sequence
        from={act3.recap.start - TIMINGS.act3.start}
        durationInFrames={act3.recap.duration}
      >
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: theme.spacing.xxl,
          }}
        >
          <AnimatedTitle
            text="Resumen"
            subtitle="Lo que aprendiste hoy"
            fontSize={theme.fontSizes.xl}
          />

          <div
            style={{
              marginTop: theme.spacing.xxl,
              maxWidth: 1000,
            }}
          >
            <AnimatedList
              items={[
                'Clase = Organización del código',
                'Encapsulación = Datos seguros',
                'Métodos = Lógica reutilizable',
                'Flask + POO = APIs escalables',
              ]}
              icon="✓"
              delayBetweenItems={15}
            />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Segmento 3.2: Call to Action (295-300s) */}
      <Sequence
        from={act3.cta.start - TIMINGS.act3.start}
        durationInFrames={act3.cta.duration}
      >
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: theme.spacing.xxl,
          }}
        >
          <div
            style={{
              fontSize: theme.fontSizes.xxl,
              color: theme.colors.primary,
              fontWeight: theme.fontWeights.bold,
              marginBottom: theme.spacing.xl,
              textAlign: 'center',
            }}
          >
            ¡Practica creando tu propia clase!
          </div>

          <div
            style={{
              fontSize: theme.fontSizes.xl,
              color: theme.colors.secondary,
              textAlign: 'center',
            }}
          >
            🚀
          </div>

          <div
            style={{
              marginTop: theme.spacing.xl,
              fontSize: theme.fontSizes.lg,
              color: theme.colors.text,
              textAlign: 'center',
            }}
          >
            Código completo disponible
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
