/**
 * Catálogo de cartuchos / proyectos para la consola retro VONOTTE.
 * Para añadir un nuevo proyecto, coloca su carpeta en ./projects/<slug>/
 * y añade una entrada a este array.
 */
window.CONSOLE_PROJECTS = [
  {
    id: 'cortijo-3d-explorer',
    slot: '01',
    title: 'CORTIJO ANDALUZ 3D',
    subtitle: 'Visita Arquitectónica Interactiva',
    genre: '3D ARCHVIZ',
    engine: 'BLENDER 5.3 + THREE.JS',
    year: '2026',
    players: '1P · PASEO / DRON',
    status: 'READY',
    accent: '#f59e0b',
    accent2: '#22d3ee',
    url: './projects/cortijo-3d-explorer/',
    covers: [
      './assets/covers/cortijo_aerial.png',
      './assets/covers/cortijo_pool.png'
    ],
    description:
      'Recorrido 3D en tiempo real de un cortijo andaluz reconstruido desde fotos aéreas DJI. Incluye texturas PBR de cal blanca, teja árabe y piedra, vegetación orgánica, cascada animada, cielo físico con hora solar y comparador de fotos reales.',
    tags: ['WebGL PBR', 'Cielo Físico', 'Agua Animada', 'Modo Dron']
  },
  {
    id: 'slot-02',
    slot: '02',
    title: 'INSERTAR CARTUCHO',
    subtitle: 'Espacio reservado para el próximo proyecto',
    genre: 'PROXIMAMENTE',
    engine: 'SLOT DISPONIBLE',
    year: '2026',
    players: '—',
    status: 'LOCKED',
    accent: '#ec4899',
    accent2: '#8b5cf6',
    url: null,
    covers: [],
    description:
      'Ranura libre en el expositor. Cuando subas un nuevo experimento, app web o escena 3D, aparecerá aquí como un cartucho seleccionable listo para arrancar.',
    tags: ['Slot 02', 'Listo para usar']
  },
  {
    id: 'slot-03',
    slot: '03',
    title: 'PROYECTO SECRETO',
    subtitle: 'Laboratorio de prototipos',
    genre: 'DEV BUILD',
    engine: 'SLOT DISPONIBLE',
    year: '2026',
    players: '—',
    status: 'LOCKED',
    accent: '#22d3ee',
    accent2: '#3b82f6',
    url: null,
    covers: [],
    description:
      'Edita el archivo projects.js para registrar un nuevo título, portada y enlace en menos de un minuto.',
    tags: ['Slot 03', 'Configurable']
  },
  {
    id: 'slot-04',
    slot: '04',
    title: 'NUEVO EXPERIMENTO',
    subtitle: 'Archivo de creaciones interactivas',
    genre: 'SANDBOX',
    engine: 'SLOT DISPONIBLE',
    year: '2026',
    players: '—',
    status: 'LOCKED',
    accent: '#10b981',
    accent2: '#14b8a6',
    url: null,
    covers: [],
    description:
      'Tu catálogo crece contigo: cada nueva demo o aplicación tendrá su propia carátula y ficha técnica en este selector.',
    tags: ['Slot 04', 'GitHub Pages']
  }
];
