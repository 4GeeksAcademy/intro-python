import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { CodeBlock } from '../components/CodeBlock';
import { Terminal } from '../components/Terminal';
import { JSONViewer } from '../components/JSONViewer';
import { SplitScreen } from '../components/SplitScreen';
import { codeSnippets } from '../data/codeSnippets';
import { TIMINGS } from '../data/timings';
import { sampleUsers, terminalCommands } from '../data/userData';
import { theme } from '../styles/theme';

export const Act2_Practice: React.FC = () => {
  const { act2 } = TIMINGS;

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.background }}>
      {/* Segmento 2.1: Presentación del Proyecto (120-140s) */}
      <Sequence
        from={act2.projectOverview.start - TIMINGS.act2.start}
        durationInFrames={act2.projectOverview.duration}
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
            text="CRUD con Flask y POO"
            subtitle="Ejemplo Práctico"
            fontSize={theme.fontSizes.xl}
          />

          <div
            style={{
              marginTop: theme.spacing.xl,
              display: 'flex',
              justifyContent: 'space-around',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                fontFamily: theme.fonts.code,
                fontSize: theme.fontSizes.lg,
                color: theme.colors.text,
                backgroundColor: theme.colors.background,
                padding: theme.spacing.lg,
                borderRadius: theme.borderRadius.lg,
                border: `2px solid ${theme.colors.primary}`,
              }}
            >
              <div style={{ marginBottom: theme.spacing.sm }}>📁 src/</div>
              <div style={{ marginLeft: theme.spacing.md, marginBottom: theme.spacing.sm }}>
                ├── 📄 app.py <span style={{ color: theme.colors.textDark }}># Flask API</span>
              </div>
              <div style={{ marginLeft: theme.spacing.md }}>
                └── 📁 entities/
              </div>
              <div style={{ marginLeft: theme.spacing.lg }}>
                └── 📄 usuarios.py <span style={{ color: theme.colors.textDark }}># Clase POO</span>
              </div>
            </div>

            <div
              style={{
                fontSize: theme.fontSizes.xxl,
                color: theme.colors.secondary,
              }}
            >
              →
            </div>

            <div
              style={{
                fontFamily: theme.fonts.sans,
                fontSize: theme.fontSizes.lg,
                color: theme.colors.text,
                backgroundColor: theme.colors.background,
                padding: theme.spacing.lg,
                borderRadius: theme.borderRadius.lg,
                border: `2px solid ${theme.colors.secondary}`,
                textAlign: 'center',
              }}
            >
              <div style={{ marginBottom: theme.spacing.sm }}>HTTP Request</div>
              <div style={{ fontSize: theme.fontSizes.xxl, margin: theme.spacing.sm }}>↓</div>
              <div style={{ marginBottom: theme.spacing.sm }}>Flask</div>
              <div style={{ fontSize: theme.fontSizes.xxl, margin: theme.spacing.sm }}>↓</div>
              <div style={{ marginBottom: theme.spacing.sm }}>Clase Usuarios</div>
              <div style={{ fontSize: theme.fontSizes.xxl, margin: theme.spacing.sm }}>↓</div>
              <div>JSON Response</div>
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Segmento 2.2: La Clase Usuarios (140-180s) */}
      <Sequence
        from={act2.usuariosClass.start - TIMINGS.act2.start}
        durationInFrames={act2.usuariosClass.duration}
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
            text="Clase Usuarios"
            subtitle="Gestión de datos con POO"
            fontSize={theme.fontSizes.xl}
          />

          <div
            style={{
              marginTop: theme.spacing.lg,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div style={{ maxWidth: 1400 }}>
              <CodeBlock
                code={codeSnippets.usuariosClass}
                language="python"
                highlightLines={[2, 5, 8, 12, 16, 23]}
                animateLines
                durationInFrames={act2.usuariosClass.duration}
                annotation="Métodos CRUD: get_all, get_one, add, edit, delete"
              />
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Segmento 2.3.1: Flask Setup (180-195s) */}
      <Sequence
        from={act2.flaskIntegration.setup.start - TIMINGS.act2.start}
        durationInFrames={act2.flaskIntegration.setup.duration}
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
            text="Integración con Flask"
            subtitle="Setup inicial"
            fontSize={theme.fontSizes.xl}
          />

          <div
            style={{
              marginTop: theme.spacing.xl,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div style={{ maxWidth: 1400 }}>
              <CodeBlock
                code={codeSnippets.flaskSetup}
                language="python"
                highlightLines={[2, 6, 9]}
                annotation="1. Importar clase → 2. Crear instancia → 3. Agregar datos"
              />
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Segmento 2.3.2: GET Endpoints (195-215s) */}
      <Sequence
        from={act2.flaskIntegration.getEndpoints.start - TIMINGS.act2.start}
        durationInFrames={act2.flaskIntegration.getEndpoints.duration}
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
            text="GET Endpoints"
            subtitle="Obtener usuarios"
            fontSize={theme.fontSizes.xl}
          />

          <div
            style={{
              marginTop: theme.spacing.lg,
              display: 'flex',
              gap: theme.spacing.lg,
            }}
          >
            <div style={{ flex: 1 }}>
              <CodeBlock
                code={codeSnippets.flaskGetAll}
                language="python"
                highlightLines={[3]}
                annotation="Obtener todos los usuarios"
              />

              <div style={{ marginTop: theme.spacing.md }}>
                <CodeBlock
                  code={codeSnippets.flaskGetOne}
                  language="python"
                  highlightLines={[3]}
                  annotation="Obtener un usuario por ID"
                />
              </div>
            </div>

            <div style={{ flex: 1 }}>
              <JSONViewer
                data={sampleUsers}
                animateKeys
                durationInFrames={act2.flaskIntegration.getEndpoints.duration}
              />
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Segmento 2.3.3: POST Endpoint (215-235s) */}
      <Sequence
        from={act2.flaskIntegration.postEndpoint.start - TIMINGS.act2.start}
        durationInFrames={act2.flaskIntegration.postEndpoint.duration}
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
            text="POST Endpoint"
            subtitle="Crear nuevo usuario"
            fontSize={theme.fontSizes.xl}
          />

          <div
            style={{
              marginTop: theme.spacing.lg,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div style={{ maxWidth: 1400 }}>
              <CodeBlock
                code={codeSnippets.flaskPost}
                language="python"
                highlightLines={[3, 10, 11]}
                annotation="Validar → Crear usuario → Agregar a la lista"
              />
            </div>
          </div>

          <div
            style={{
              marginTop: theme.spacing.lg,
              textAlign: 'center',
              fontSize: theme.fontSizes.lg,
              color: theme.colors.success,
            }}
          >
            ✓ Status 201 Created
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Segmento 2.3.4: PUT y DELETE (235-255s) */}
      <Sequence
        from={act2.flaskIntegration.putDelete.start - TIMINGS.act2.start}
        durationInFrames={act2.flaskIntegration.putDelete.duration}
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
            text="PUT y DELETE"
            subtitle="Editar y Eliminar"
            fontSize={theme.fontSizes.xl}
          />

          <div
            style={{
              marginTop: theme.spacing.lg,
            }}
          >
            <SplitScreen
              left={
                <div>
                  <div
                    style={{
                      fontSize: theme.fontSizes.lg,
                      color: theme.colors.http.put,
                      marginBottom: theme.spacing.sm,
                      textAlign: 'center',
                    }}
                  >
                    PUT - Actualizar
                  </div>
                  <CodeBlock
                    code={codeSnippets.flaskPut}
                    language="python"
                    highlightLines={[9, 10]}
                  />
                </div>
              }
              right={
                <div>
                  <div
                    style={{
                      fontSize: theme.fontSizes.lg,
                      color: theme.colors.http.delete,
                      marginBottom: theme.spacing.sm,
                      textAlign: 'center',
                    }}
                  >
                    DELETE - Eliminar
                  </div>
                  <CodeBlock
                    code={codeSnippets.flaskDelete}
                    language="python"
                    highlightLines={[7]}
                  />
                </div>
              }
              splitRatio={0.5}
              animateEntry="both"
            />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Segmento 2.4: Demo en Acción (255-285s) */}
      <Sequence
        from={act2.liveDemo.start - TIMINGS.act2.start}
        durationInFrames={act2.liveDemo.duration}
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
            text="Demo en Vivo"
            subtitle="CRUD completo en acción"
            fontSize={theme.fontSizes.xl}
          />

          <div
            style={{
              marginTop: theme.spacing.lg,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div style={{ maxWidth: 1400, width: '100%' }}>
              <Terminal
                commands={terminalCommands}
                typingSpeed={2}
                startFrame={act2.liveDemo.start - TIMINGS.act2.start}
              />
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
