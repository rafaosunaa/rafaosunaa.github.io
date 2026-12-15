import { studyProjects } from './studyProjects'

export type Artwork = 'greenhouse' | 'robot' | 'connect' | 'flappy' | 'solar' | 'network' | 'unity' | 'agriculture' | 'blueprint'
export const categories = ['Software', 'Web', 'Sistemas y redes', 'Seguridad', 'Domótica', 'Robótica', 'Videojuegos', 'Otros'] as const
export type Category = typeof categories[number]

export interface Project {
  id: string
  title: string
  category: Category
  description: string
  technologies: string[]
  artwork: Artwork
  featured?: boolean
  context?: string
  examples?: string[]
  image?: { src: string; alt: string; caption?: string }
  video?: string
  walkthrough?: string
  github?: string
  demo?: string
  resource?: { label: string; url: string }
}

const github = 'https://github.com/rafaosunaa/'

export const projects: Project[] = [
  {
    id: 'gestion-agricola', title: 'Gestión agrícola por Telegram', category: 'Software', artwork: 'agriculture', featured: true, context: 'Proyecto privado',
    description: 'Mini App de Telegram para registrar jornadas de campo y centralizar la gestión de los partes diarios.',
    examples: [
      'Cada trabajador revisa y corrige sus jornadas en la Mini App. Telegram le avisa cuando tiene un parte pendiente.',
      'Desde administración se pueden consultar las horas por periodo y generar los partes en PDF para archivarlos en Google Drive.',
    ],
    technologies: ['Python', 'Telegram Mini Apps', 'Google Drive', 'PDF'],
  },
  {
    id: 'invernadero', title: 'Domótica de invernadero', category: 'Domótica', artwork: 'greenhouse', featured: true,
    description: 'En esta maqueta, Arduino mide las condiciones del invernadero y regula la ventilación. Las lecturas se pueden consultar en la web.',
    examples: [
      'El DHT22 mide la temperatura y la humedad del aire. Otros dos sensores registran la humedad del suelo y la luz.',
      'El programa compara la temperatura con un umbral para encender el ventilador. Los datos se exportan a CSV para representarlos en WordPress.',
    ],
    technologies: ['Arduino', 'DHT22', 'LDR', 'CSV', 'WordPress'], github: github + 'Automated-Greenhouse-Project',
    resource: { label: 'Ver memoria', url: github + 'Automated-Greenhouse-Project/blob/master/Documentaci%C3%B3n.pdf' },
  },
  {
    id: 'lego-ev3', title: 'Robot de reparto LEGO EV3', category: 'Robótica', artwork: 'robot', featured: true, context: 'Proyecto en equipo',
    description: 'En equipo, programamos un robot LEGO EV3 para recoger y entregar paquetes en una ciudad simulada.',
    examples: [
      'La aplicación de escritorio en Java se comunica con el robot mediante MQTT. El programa del EV3 está escrito en Python con Pybricks.',
      'La búsqueda en anchura calcula la ruta más corta entre cruces conectados. El robot la convierte en avances y giros, con ayuda de los sensores de color y del giroscopio.',
    ],
    technologies: ['LEGO Mindstorms EV3', 'Java', 'Python', 'Pybricks', 'MQTT', 'BFS'], github: github + 'LegoEv3-FollowRoute-DeliverPackages', walkthrough: 'https://youtu.be/USjFG8ZzcyE',
    resource: { label: 'Ver memoria', url: github + 'LegoEv3-FollowRoute-DeliverPackages/blob/main/HowToMakeIt.pdf' },
  },
  {
    id: 'solar-system', title: 'Solar System Explorer', category: 'Software', artwork: 'solar', featured: true,
    description: 'Simulación 3D del sistema solar con control de cámara, vistas simultáneas, selección de planetas e interacción con un satélite.',
    examples: [
      'La pantalla dividida permite comparar una misma órbita desde arriba, de lado y en perspectiva sin perder la posición de los planetas.',
      'Un grafo de escena organiza las piezas del satélite. Los paneles solares se pueden girar por separado mientras el satélite se desplaza.',
    ],
    technologies: ['C++', 'OpenGL', 'FreeGLUT', 'CMake'], github: github + 'Solar-System-Explorer-OpenGL', walkthrough: 'https://youtu.be/zb7eA66MRnI',
    resource: { label: 'Ver memoria', url: github + 'Solar-System-Explorer-OpenGL/blob/master/Documentaci%C3%B3n%20.pdf' },
  },
  {
    id: 'cableado', title: 'Cableado estructurado para un edificio de oficinas', category: 'Sistemas y redes', artwork: 'blueprint', context: 'Proyecto ASIR',
    description: 'Diseño sobre plano de la red de voz, datos y Wi‑Fi de un edificio de oficinas de tres plantas. El dossier traduce los requisitos del edificio en una propuesta de infraestructura con memoria, pliego y presupuesto.',
    examples: [
      'Situé los repartidores y las tomas de cada planta sobre el plano y diferencié los recorridos horizontales del enlace troncal entre plantas.',
      'A partir de los recorridos estimé 1.320 metros de cable de categoría 6. El presupuesto incluye también la electrónica de red y la cobertura Wi‑Fi.',
    ],
    technologies: ['Cableado estructurado', 'Planos de planta', 'Wi‑Fi', 'Presupuesto'],
    image: { src: '/plano-cableado-asir.webp', alt: 'Plano de la planta baja con los recorridos del cableado, las tomas terminales y los recintos de telecomunicaciones.', caption: 'Plano original del dossier de ASIR' },
    github: github + 'Network-Planning-and-Administration-ASIR',
    resource: { label: 'Ver planos y memoria', url: github + 'Network-Planning-and-Administration-ASIR/blob/main/Structured_Cabling_Projec_Two-Story%20Building.pdf' },
  },
  {
    id: 'domotica-hogar', title: 'Domótica para el hogar', category: 'Domótica', artwork: 'blueprint', context: 'Recursos pendientes',
    description: 'Trabajos de automatización doméstica con Raspberry Pi y Arduino, con distintos sensores y alarmas.',
    technologies: ['Raspberry Pi', 'Arduino', 'Sensores', 'Alarmas'],
  },
  {
    id: 'webs', title: 'Proyectos de desarrollo web', category: 'Web', artwork: 'agriculture', context: 'Enlaces pendientes',
    description: 'Selección de páginas web realizadas. Los detalles y enlaces se incorporarán a medida que estén disponibles.',
    technologies: [],
  },
  {
    id: 'connect-4', title: 'Connect 4 con IA', category: 'Videojuegos', artwork: 'connect',
    description: 'Jugador automático de Conecta 4 en Java. Evalúa las posiciones del tablero y elige la jugada mediante Minimax con poda alfa-beta.',
    examples: [
      'Para comparar jugadas, el programa copia el tablero y simula las respuestas del rival. La evaluación tiene en cuenta filas, columnas y diagonales.',
      'La poda alfa-beta descarta ramas que ya no pueden mejorar la decisión. En las pruebas observé el coste en memoria de guardar el árbol de jugadas.',
    ],
    technologies: ['Java', 'Minimax', 'Poda alfa-beta'], github: github + 'IA-Player-for-Line-Up-4',
    resource: { label: 'Ver memoria', url: github + 'IA-Player-for-Line-Up-4/blob/main/Osuna-Ventura-RafaelGuion4.pdf' },
  },
  {
    id: 'flappy-ia', title: 'Flappy Bird con IA', category: 'Videojuegos', artwork: 'flappy',
    description: 'Experimento de neuroevolución en JavaScript que compara variantes de cruce y mutación para aprender a esquivar obstáculos.',
    examples: [
      'Comparé tres variantes de entrenamiento de la red neuronal. En una cambié el cruce, en otra la mutación y en la tercera combiné ambos cambios.',
      'En mis pruebas, combinar ambos cambios dio la mejor media de las tres variantes. La versión original obtuvo una media superior, con variaciones entre partidas.',
    ],
    technologies: ['JavaScript', 'HTML Canvas', 'Algoritmos genéticos'], github: github + 'Flappy-Bird-AI-Genetic-Algorithms',
    resource: { label: 'Ver memoria', url: github + 'Flappy-Bird-AI-Genetic-Algorithms/blob/main/Osuna-Ventura-Rafael-Analisis-Guion3.pdf' },
  },
  {
    id: 'qualityfood', title: 'QualityFood', category: 'Software', artwork: 'connect', context: 'Modelado académico',
    description: 'Diseño de una aplicación móvil sobre alimentación. Las memorias y modelos describen los casos de uso de escaneo de productos, registro nutricional y recetas.',
    examples: [
      'El equipo partió de historias de usuario, como escanear un código de barras para consultar la información nutricional de un producto.',
      'Los diagramas y los modelos editables de Visual Paradigm documentan cómo se registran calorías y se comparten recetas.',
    ],
    technologies: ['UML', 'Visual Paradigm', 'Casos de uso'], github: github + 'QualityFood-App-Software-Design-Project',
    resource: { label: 'Ver memoria', url: github + 'QualityFood-App-Software-Design-Project/blob/main/prac4G404.pdf' },
  },
  {
    id: 'redes', title: 'Seguridad y alta disponibilidad', category: 'Seguridad', artwork: 'network', context: 'Prácticas ASIR',
    description: 'Colección de prácticas sobre protección de sistemas y continuidad del servicio.',
    examples: [
      'Documenté la creación de copias de seguridad y el uso de un gestor de contraseñas en prácticas independientes.',
      'En Windows Server 2008 R2 estudié la programación de copias y las opciones de restauración del sistema.',
    ],
    technologies: ['Copias de seguridad', 'Firewalls', 'Virtualización'], github: github + 'Security-and-High-Availability-ASIR',
    resource: { label: 'Ver memoria', url: github + 'Security-and-High-Availability-ASIR/blob/main/CopiasdeSeguridad-RafaelOsunaVentura.pdf' },
  },
  ...studyProjects,
  {
    id: 'unity', title: 'Remake de Tomb Raider', category: 'Videojuegos', artwork: 'unity', context: 'Ficha pendiente',
    description: 'Proyecto desarrollado con Unity y C#. Ficha y recursos pendientes de completar.',
    technologies: ['Unity', 'C#'],
  },
  {
    id: 'otro-videojuego', title: 'Videojuego pendiente de publicar', category: 'Videojuegos', artwork: 'unity', context: 'Publicación pendiente',
    description: 'Proyecto de videojuego adicional. El título, los detalles y los recursos se añadirán al preparar su publicación.',
    technologies: [],
  },
]
