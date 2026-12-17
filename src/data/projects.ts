import { studyProjects } from './studyProjects'

export type Artwork = 'greenhouse' | 'robot' | 'connect' | 'flappy' | 'solar' | 'network' | 'unity' | 'agriculture' | 'blueprint'
export const categories = ['Software', 'Web', 'Sistemas y redes', 'Seguridad', 'Domótica', 'Robótica', 'Videojuegos', 'Otros'] as const
export type Category = typeof categories[number]

export interface ProjectImage { src: string; alt: string }

export interface Project {
  id: string
  title: string
  category: Category
  description: string
  technologies: string[]
  artwork: Artwork
  featured?: boolean
  practices?: Project[]
  unpublished?: boolean
  context?: string
  examples?: string[]
  languages?: string[]
  gallery?: ProjectImage[]
  video?: string
  walkthrough?: string
  github?: string
  demo?: string
  resource?: { label: string; url: string }
}

const github = 'https://github.com/rafaosunaa/'

export const entries: Project[] = [
  {
    id: 'gestion-agricola', title: 'Gestión agrícola por Telegram', category: 'Software', artwork: 'agriculture', featured: true, context: 'Proyecto privado',
    description: 'Mini App de Telegram para registrar jornadas de campo y centralizar la gestión de los partes diarios.',
    examples: [
      'Cada trabajador revisa y corrige sus jornadas en la Mini App. Telegram le avisa cuando tiene un parte pendiente.',
      'Desde administración se pueden consultar las horas por periodo y generar los partes en PDF para archivarlos en Google Drive.',
    ],
    languages: ['Python'],
    technologies: ['Telegram Mini Apps', 'Google Drive', 'PDF'],
  },
  {
    id: 'invernadero', title: 'Domótica de invernadero', category: 'Domótica', artwork: 'greenhouse', featured: true,
    description: 'Construí una maqueta con Arduino Uno. El controlador en C++ lee la temperatura, la humedad del aire y del suelo y la luz para gestionar la ventilación y la iluminación.',
    examples: [
      'El DHT22 mide la temperatura y la humedad del aire. Otros dos sensores registran la humedad del suelo y la luz.',
      'En ocho pruebas simuladas, el ventilador se activó a partir de 17 °C. Si fallaba el sensor, el controlador daba un aviso y mantenía el estado del ventilador.',
    ],
    gallery: [
      { src: '/projects/Autom-maqueta.jpg', alt: 'Maqueta del invernadero' },
      { src: '/projects/Autom-iluminacion.jpg', alt: 'Iluminación interior' },
    ],
    languages: ['C++'],
    technologies: ['Arduino Uno', 'DHT22', 'LDR', 'CSV', 'WordPress'], github: github + 'Automated-Greenhouse-Project',
    resource: { label: 'Ver memoria', url: github + 'Automated-Greenhouse-Project/blob/master/Documentaci%C3%B3n.pdf' },
  },
  {
    id: 'lego-ev3', title: 'Robot de reparto LEGO EV3', category: 'Robótica', artwork: 'robot', featured: true, context: 'Proyecto en equipo',
    description: 'En equipo conectamos un mapa de pedidos en Java con un programa en Python que guía al EV3 por una ciudad en miniatura.',
    examples: [
      'El cliente Swing envía los pedidos por MQTT. En una prueba con transporte simulado, las 30 rutas entre la base y cinco destinos coincidieron con las distancias previstas.',
      'La búsqueda en anchura calcula la ruta más corta entre cruces conectados. El robot la convierte en avances y giros, con ayuda de los sensores de color y del giroscopio.',
    ],
    gallery: [
      { src: '/projects/LegoE-mapa.jpg', alt: 'Mapa de reparto' },
      { src: '/projects/LegoE-pedido.jpg', alt: 'Confirmación del pedido' },
      { src: '/projects/LegoE-reparto.gif', alt: 'Cliente Swing con posiciones simuladas' },
    ],
    languages: ['Java', 'Python'],
    technologies: ['LEGO EV3', 'Swing', 'Pybricks', 'MQTT', 'BFS'], github: github + 'LegoEv3-FollowRoute-DeliverPackages', walkthrough: 'https://youtu.be/USjFG8ZzcyE',
    resource: { label: 'Ver memoria', url: github + 'LegoEv3-FollowRoute-DeliverPackages/blob/main/HowToMakeIt.pdf' },
  },
  {
    id: 'solar-system', title: 'Solar System Explorer', category: 'Software', artwork: 'solar', featured: true,
    description: 'Programé en C++ y OpenGL una escena que permite seguir diez cuerpos celestes. Cada planeta gira sobre su eje mientras recorre su órbita, y la cámara puede cambiar de objetivo en pleno movimiento.',
    examples: [
      'La pantalla dividida permite comparar una misma órbita desde arriba, de lado y en perspectiva sin perder la posición de los planetas.',
      'Un grafo de escena organiza las piezas del satélite. Los paneles solares se pueden girar por separado mientras el satélite se desplaza.',
    ],
    gallery: [
      { src: '/projects/Solar-planta.png', alt: 'La Tierra desde arriba' },
      { src: '/projects/Solar-dividida.png', alt: 'Tres cámaras en pantalla dividida' },
      { src: '/projects/Solar-recorrido.gif', alt: 'Recorrido por el sistema solar' },
    ],
    languages: ['C++14'],
    technologies: ['OpenGL', 'FreeGLUT', 'CMake', 'LodePNG'], github: github + 'Solar-System-Explorer-OpenGL', walkthrough: 'https://youtu.be/zb7eA66MRnI',
    resource: { label: 'Ver memoria', url: github + 'Solar-System-Explorer-OpenGL/blob/master/Documentaci%C3%B3n%20.pdf' },
  },
  {
    id: 'cableado', title: 'Cableado estructurado para un edificio de oficinas', category: 'Sistemas y redes', artwork: 'blueprint', context: 'Proyecto ASIR',
    description: 'Diseño sobre plano de la red de voz, datos y Wi‑Fi de un edificio de oficinas de tres plantas. El dossier traduce los requisitos del edificio en una propuesta de infraestructura con memoria, pliego y presupuesto.',
    examples: [
      'Distribuí ocho oficinas por planta y conecté los repartidores por fibra óptica. Los planos sitúan los puestos y las tomas de voz y datos.',
      'A partir de los recorridos estimé 1.320 metros de cable de categoría 6. El presupuesto incluye también la electrónica de red y la cobertura Wi‑Fi.',
    ],
    gallery: [
      { src: '/plano-cableado-asir.webp', alt: 'Tomas y recorridos del cableado' },
      { src: '/projects/Netwo-distribucion.jpg', alt: 'Distribución de oficinas' },
      { src: '/projects/Netwo-puestos.jpg', alt: 'Puestos de trabajo' },
    ],
    technologies: ['Cableado estructurado', 'Planos de planta', 'Wi‑Fi', 'Presupuesto'],
    github: github + 'Network-Planning-and-Administration-ASIR',
    resource: { label: 'Ver planos y memoria', url: github + 'Network-Planning-and-Administration-ASIR/blob/main/Structured_Cabling_Projec_Two-Story%20Building.pdf' },
  },
  {
    id: 'domotica-hogar', title: 'Domótica para el hogar', category: 'Domótica', artwork: 'blueprint', context: 'Recursos pendientes',
    description: 'Trabajos de automatización doméstica con Raspberry Pi y Arduino, con distintos sensores y alarmas.',
    technologies: ['Raspberry Pi', 'Arduino', 'Sensores', 'Alarmas'],
  },
  {
    id: 'portfolio', title: 'Portfolio personal', category: 'Web', artwork: 'blueprint',
    description: 'Diseñé este escritorio en React y TypeScript para explorar mis proyectos como archivos. Cada ficha se puede mover, minimizar y restaurar.',
    examples: [
      'El explorador permite buscar por tecnología y filtrar por categoría en español, inglés y francés.',
      'La placa base conecta cada habilidad con los proyectos donde la he aplicado.',
    ],
    gallery: [
      { src: '/projects/portada.png', alt: 'Portada en escritorio' },
      { src: '/projects/proyectos.png', alt: 'Explorador de proyectos' },
      { src: '/projects/movil.png', alt: 'Portada en móvil' },
      { src: '/projects/404.png', alt: 'Ventana de error 404' },
    ],
    languages: ['TypeScript', 'HTML', 'CSS'],
    technologies: ['React', 'GSAP', 'Vite', 'Tailwind CSS', 'GitHub Pages'], github: github + 'rafaosunaa.github.io',
  },
  {
    id: 'webs', unpublished: true, title: 'Proyectos de desarrollo web', category: 'Web', artwork: 'agriculture', context: 'Enlaces pendientes',
    description: 'Selección de páginas web realizadas. Los detalles y enlaces se incorporarán a medida que estén disponibles.',
    technologies: [],
  },
  {
    id: 'connect-4', context: 'Proyecto en equipo', title: 'Connect 4 con IA', category: 'Videojuegos', artwork: 'connect',
    description: 'Desarrollé un rival de Conecta 4 en Java. Desde el mismo tablero de Swing se puede jugar contra otra persona, contra un jugador aleatorio o contra la IA.',
    examples: [
      'Minimax explora cuatro niveles de jugadas y respuestas. La evaluación puntúa las alineaciones horizontales, verticales y diagonales.',
      'La poda alfa-beta descarta ramas que ya no pueden mejorar la decisión. En las pruebas observé el coste en memoria de guardar el árbol de jugadas.',
    ],
    gallery: [
      { src: '/projects/IA-Pl-ventana.png', alt: 'Tablero en Swing' },
      { src: '/projects/IA-Pl-partida.gif', alt: 'Tres turnos por jugador' },
      { src: '/projects/IA-Pl-columna.png', alt: 'Prueba de columna llena' },
    ],
    languages: ['Java'],
    technologies: ['Swing', 'Minimax', 'Poda alfa-beta'], github: github + 'IA-Player-for-Line-Up-4',
    resource: { label: 'Ver memoria', url: github + 'IA-Player-for-Line-Up-4/blob/main/Osuna-Ventura-RafaelGuion4.pdf' },
  },
  {
    id: 'flappy-ia', context: 'Proyecto en equipo', title: 'Flappy Bird con IA', category: 'Videojuegos', artwork: 'flappy',
    description: 'En cada generación, 50 redes neuronales aprenden a esquivar obstáculos. Cada una decide si debe saltar a partir de la altura del agente y la posición del siguiente hueco.',
    examples: [
      'Comparé tres variantes de entrenamiento de la red neuronal. En una cambié el cruce, en otra la mutación y en la tercera combiné ambos cambios.',
      'Al desactivar la mutación y analizar 18.000 pesos, detectamos que las dos variantes de cruce por intervalo no heredaban ningún peso del segundo progenitor.',
    ],
    gallery: [
      { src: '/projects/Flapp-mutacion.png', alt: 'Variante de mutación' },
      { src: '/projects/Flapp-evolucion.gif', alt: 'Cruce y mutación en ejecución' },
      { src: '/projects/Flapp-resultados.svg', alt: 'Pesos heredados sin mutación' },
    ],
    languages: ['JavaScript'],
    technologies: ['HTML Canvas', 'Node.js', 'Algoritmos genéticos'], github: github + 'Flappy-Bird-AI-Genetic-Algorithms',
    resource: { label: 'Ver memoria', url: github + 'Flappy-Bird-AI-Genetic-Algorithms/blob/main/Osuna-Ventura-Rafael-Analisis-Guion3.pdf' },
  },
  {
    id: 'qualityfood', title: 'QualityFood', category: 'Software', artwork: 'connect', context: 'Modelado académico',
    description: 'En equipo diseñamos el recorrido de una app de nutrición, desde escanear un producto hasta registrar calorías. La entrega reúne tres versiones del modelo UML con sus diagramas editables.',
    examples: [
      'El equipo partió de historias de usuario, como escanear un código de barras para consultar la información nutricional de un producto.',
      'Los diagramas y los modelos editables de Visual Paradigm documentan cómo se registran calorías y se comparten recetas.',
    ],
    gallery: [
      { src: '/projects/Quali-uml7.png', alt: 'Escaneo y entrada manual' },
      { src: '/projects/Quali-uml8.png', alt: 'Diagrama de secuencia' },
    ],
    technologies: ['UML', 'Visual Paradigm', 'Casos de uso'], github: github + 'QualityFood-App-Software-Design-Project',
    resource: { label: 'Ver memoria', url: github + 'QualityFood-App-Software-Design-Project/blob/main/prac4G404.pdf' },
  },
  {
    id: 'redes', title: 'Seguridad y alta disponibilidad', category: 'Seguridad', artwork: 'network', context: 'Prácticas ASIR',
    description: 'Reuní quince prácticas sobre protección de accesos, exposición de metadatos y recuperación de datos. Una de las preguntas era cómo saber si una copia conserva el contenido original.',
    examples: [
      'En un ensayo aparte se recuperó un CSV ficticio desde un ZIP y se comprobó su integridad con CRC y SHA-256.',
      'En Windows Server 2008 R2 estudié la programación de copias y las opciones de restauración del sistema.',
    ],
    gallery: [
      { src: '/projects/windows-backup.webp', alt: 'Instalación de copias de seguridad en Windows Server' },
    ],
    technologies: ['Windows Server', 'ZIP', 'CRC', 'SHA-256'], github: github + 'Security-and-High-Availability-ASIR',
    resource: { label: 'Ver memoria', url: github + 'Security-and-High-Availability-ASIR/blob/main/CopiasdeSeguridad-RafaelOsunaVentura.pdf' },
  },
  ...studyProjects,
  {
    id: 'unity', title: 'Remake de Tomb Raider', category: 'Videojuegos', artwork: 'unity', context: 'Ficha pendiente',
    description: 'Proyecto desarrollado con Unity y C#. Ficha y recursos pendientes de completar.',
    languages: ['C#'],
    technologies: ['Unity'],
  },
  {
    id: 'otro-videojuego', unpublished: true, title: 'Videojuego pendiente de publicar', category: 'Videojuegos', artwork: 'unity', context: 'Publicación pendiente',
    description: 'Proyecto de videojuego adicional. El título, los detalles y los recursos se añadirán al preparar su publicación.',
    technologies: [],
  },
]

// Keep the original material available to the skills board and the practice folders.
function practiceFolder(id: string, title: string, description: string, ids: string[]): Project {
  const practices = ids.map(key => {
    const entry = entries.find(item => item.id === key)
    if (!entry) throw new Error('Unknown practice: ' + key)
    return entry
  })
  return {
    id, title, description, practices,
    context: 'Prácticas por área',
    category: practices[0].category,
    artwork: practices[0].artwork,
    languages: [...new Set(practices.flatMap(item => item.languages ?? []))],
    technologies: [...new Set(practices.flatMap(item => item.technologies))],
  }
}

const folders = [
  practiceFolder(
    'lab-code', 'Programación y arquitectura',
    'En C++ trabajé con punteros, recursividad y memoria dinámica. Con el 8085 y DLX seguí los datos entre registros, memoria y puertos para entender qué ocurre al ejecutar cada instrucción.',
    ['fundamentos-c', 'ensamblador'],
  ),
  practiceFolder(
    'lab-web', 'Desarrollo web y datos',
    'Creé interfaces con HTML, CSS y JavaScript para filtrar catálogos XML. En el servidor usé PHP y MySQLi para convertir consultas SQL en tablas de inventario y formularios.',
    ['lenguajes-marcas', 'implantacion-web'],
  ),
  practiceFolder(
    'lab-db', 'Bases de datos y SQL',
    'Pasé de modelar relaciones y consultar datos de empleados a programar procedimientos y disparadores en MySQL. Practiqué cómo tratar registros duplicados y limitar importes antes de guardarlos.',
    ['gestion-bbdd', 'admin-bbdd'],
  ),
  practiceFolder(
    'lab-sys', 'Sistemas y hardware',
    'Trabajé con máquinas virtuales, permisos de usuario y almacenamiento en red. Comparé configuraciones RAID en Windows y Ubuntu y monté un NAS con Raspberry Pi y Samba.',
    ['admin-sistemas', 'hardware'],
  ),
  practiceFolder(
    'lab-net', 'Redes y seguridad',
    'Segmenté redes con VLAN en Packet Tracer y configuré DHCP y DNS. También documenté cómo mantener un servicio disponible con un clúster y cómo verificar la integridad de una copia de seguridad.',
    ['packet-tracer', 'servicios-red', 'redes'],
  ),
]

const grouped = new Set(folders.flatMap(folder => folder.practices))
export const projects = [
  ...entries.filter(entry => !entry.unpublished && !grouped.has(entry)),
  ...folders,
]
