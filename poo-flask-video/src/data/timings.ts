// Configuración de timings del video (30 fps)
// 1 segundo = 30 frames
// 5 minutos = 300 segundos = 9000 frames

export const TIMINGS = {
  // Acto 1: Introducción (0-120s = 0-3600 frames)
  act1: {
    start: 0,
    end: 3600,

    hook: {
      start: 0,
      duration: 450,                // 15s
    },

    classConcept: {
      start: 450,
      duration: 900,                // 30s
    },

    pillars: {
      encapsulation: {
        start: 1350,
        duration: 600,              // 20s
      },
      inheritance: {
        start: 1950,
        duration: 600,              // 20s
      },
      polymorphism: {
        start: 2550,
        duration: 600,              // 20s
      },
      abstraction: {
        start: 3150,
        duration: 450,              // 15s
      },
    },
  },

  // Acto 2: Práctica (120-285s = 3600-8550 frames)
  act2: {
    start: 3600,
    end: 8550,

    projectOverview: {
      start: 3600,
      duration: 600,                // 20s
    },

    usuariosClass: {
      start: 4200,
      duration: 1200,               // 40s
    },

    flaskIntegration: {
      setup: {
        start: 5400,
        duration: 450,              // 15s
      },
      getEndpoints: {
        start: 5850,
        duration: 600,              // 20s
      },
      postEndpoint: {
        start: 6450,
        duration: 600,              // 20s
      },
      putDelete: {
        start: 7050,
        duration: 600,              // 20s
      },
    },

    liveDemo: {
      start: 7650,
      duration: 900,                // 30s
    },
  },

  // Acto 3: Conclusión (285-300s = 8550-9000 frames)
  act3: {
    start: 8550,
    end: 9000,

    recap: {
      start: 8550,
      duration: 300,                // 10s
    },

    cta: {
      start: 8850,
      duration: 150,                // 5s
    },
  },
};

// Configuración de video
export const VIDEO_CONFIG = {
  fps: 30,
  width: 1920,
  height: 1080,
  durationInFrames: 9000,           // 5 minutos
};
