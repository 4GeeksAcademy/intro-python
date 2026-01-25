import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { CodeBlock } from '../components/CodeBlock';
import { AnimatedList } from '../components/AnimatedList';
import { SplitScreen } from '../components/SplitScreen';
import { codeSnippets } from '../data/codeSnippets';
import { TIMINGS } from '../data/timings';
import { theme } from '../styles/theme';

export const Act1_Introduction: React.FC = () => {
  const { act1 } = TIMINGS;

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.background }}>
      {/* Segmento 1.1: Hook y Contexto (0-15s) */}
      <Sequence
        from={act1.hook.start}
        durationInFrames={act1.hook.duration}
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
            text="POO en Python"
            subtitle="Para APIs con Flask"
            color={theme.colors.primary}
          />

          <div
            style={{
              marginTop: theme.spacing.xxl,
              fontSize: theme.fontSizes.xl,
              color: theme.colors.text,
              textAlign: 'center',
            }}
          >
            ¿Por qué usar clases en tus APIs?
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Segmento 1.2: ¿Qué es una Clase? (15-45s) */}
      <Sequence
        from={act1.classConcept.start}
        durationInFrames={act1.classConcept.duration}
      >
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: theme.spacing.xxl,
          }}
        >
          <AnimatedTitle
            text="¿Qué es una Clase?"
            fontSize={theme.fontSizes.xl}
          />

          <div
            style={{
              marginTop: theme.spacing.xl,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div style={{ maxWidth: 1200 }}>
              <CodeBlock
                code={codeSnippets.perroClass}
                language="python"
                highlightLines={[1, 2, 3, 5, 6]}
                animateLines
                durationInFrames={act1.classConcept.duration}
              />
            </div>
          </div>

          <div
            style={{
              marginTop: theme.spacing.lg,
              fontSize: theme.fontSizes.lg,
              color: theme.colors.text,
              textAlign: 'center',
            }}
          >
            Clase = Plano | Objeto = Casa construida
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Segmento 1.3.1: Encapsulación (45-65s) */}
      <Sequence
        from={act1.pillars.encapsulation.start}
        durationInFrames={act1.pillars.encapsulation.duration}
      >
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: theme.spacing.xxl,
          }}
        >
          <AnimatedTitle
            text="Encapsulación"
            subtitle="Ocultar detalles internos"
            fontSize={theme.fontSizes.xl}
          />

          <div
            style={{
              marginTop: theme.spacing.xl,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div style={{ maxWidth: 1200 }}>
              <CodeBlock
                code={codeSnippets.cuentaBancaria}
                language="python"
                highlightLines={[3]}
                annotation="El atributo _saldo es protegido (privado por convención)"
              />
            </div>
          </div>

          <div
            style={{
              marginTop: theme.spacing.lg,
              fontSize: theme.fontSizes.lg,
              color: theme.colors.text,
              textAlign: 'center',
            }}
          >
            🔒 Datos privados + Métodos públicos = Seguridad
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Segmento 1.3.2: Herencia (65-85s) */}
      <Sequence
        from={act1.pillars.inheritance.start}
        durationInFrames={act1.pillars.inheritance.duration}
      >
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: theme.spacing.xxl,
          }}
        >
          <AnimatedTitle
            text="Herencia"
            subtitle="Reutilizar código de otras clases"
            fontSize={theme.fontSizes.xl}
          />

          <div
            style={{
              marginTop: theme.spacing.xl,
              display: 'flex',
              gap: theme.spacing.lg,
              justifyContent: 'center',
            }}
          >
            <div style={{ flex: 1, maxWidth: 550 }}>
              <CodeBlock
                code={codeSnippets.herenciaAnimal}
                language="python"
                highlightLines={[5]}
                annotation="Perro hereda de Animal"
              />
            </div>

            <div style={{ flex: 1, maxWidth: 550 }}>
              <CodeBlock
                code={codeSnippets.vehiculoCoche}
                language="python"
                highlightLines={[9]}
                annotation="super() llama al constructor padre"
              />
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Segmento 1.3.3: Polimorfismo (85-105s) */}
      <Sequence
        from={act1.pillars.polymorphism.start}
        durationInFrames={act1.pillars.polymorphism.duration}
      >
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: theme.spacing.xxl,
          }}
        >
          <AnimatedTitle
            text="Polimorfismo"
            subtitle="Mismo método, diferentes comportamientos"
            fontSize={theme.fontSizes.xl}
          />

          <div
            style={{
              marginTop: theme.spacing.xl,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div style={{ maxWidth: 1200 }}>
              <SplitScreen
                left={
                  <div
                    style={{
                      textAlign: 'center',
                      backgroundColor: theme.colors.background,
                      padding: theme.spacing.lg,
                      borderRadius: theme.borderRadius.lg,
                      border: `2px solid ${theme.colors.http.get}`,
                    }}
                  >
                    <div
                      style={{
                        fontSize: theme.fontSizes.xxl,
                        marginBottom: theme.spacing.md,
                      }}
                    >
                      🐱
                    </div>
                    <div style={{ fontSize: theme.fontSizes.lg, color: theme.colors.text }}>
                      Gato.hablar() → "Miau"
                    </div>
                  </div>
                }
                right={
                  <div
                    style={{
                      textAlign: 'center',
                      backgroundColor: theme.colors.background,
                      padding: theme.spacing.lg,
                      borderRadius: theme.borderRadius.lg,
                      border: `2px solid ${theme.colors.http.post}`,
                    }}
                  >
                    <div
                      style={{
                        fontSize: theme.fontSizes.xxl,
                        marginBottom: theme.spacing.md,
                      }}
                    >
                      🐕
                    </div>
                    <div style={{ fontSize: theme.fontSizes.lg, color: theme.colors.text }}>
                      Perro.hablar() → "Guau"
                    </div>
                  </div>
                }
                splitRatio={0.5}
                animateEntry="both"
              />
            </div>
          </div>

          <div
            style={{
              marginTop: theme.spacing.xl,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div style={{ maxWidth: 800 }}>
              <CodeBlock
                code={codeSnippets.polimorfismoSimple}
                language="python"
                highlightLines={[2, 3, 6, 7]}
              />
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Segmento 1.3.4: Abstracción (105-120s) */}
      <Sequence
        from={act1.pillars.abstraction.start}
        durationInFrames={act1.pillars.abstraction.duration}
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
            text="Abstracción"
            subtitle="Simplificar lo complejo, mostrar solo lo necesario"
            fontSize={theme.fontSizes.xl}
          />

          <div
            style={{
              marginTop: theme.spacing.xxl,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: theme.spacing.lg,
            }}
          >
            <div
              style={{
                fontSize: theme.fontSizes.xxl,
                color: theme.colors.primary,
              }}
            >
              💡
            </div>
            <div
              style={{
                fontSize: theme.fontSizes.xl,
                color: theme.colors.text,
                textAlign: 'center',
              }}
            >
              Ahora veamos esto en acción...
            </div>
            <div
              style={{
                fontSize: theme.fontSizes.lg,
                color: theme.colors.secondary,
              }}
            >
              → con Flask
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
