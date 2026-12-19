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
  thumbnail?: string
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
    description: 'La aplicación centraliza el registro de jornadas agrícolas en Telegram. Los trabajadores pueden corregir sus partes desde el móvil y el equipo de administración puede consultar las horas por periodo.',
    examples: [
      'Telegram avisa a cada trabajador cuando tiene un parte pendiente de revisión.',
      'El equipo administrativo puede generar los partes en PDF y archivarlos en Google Drive.',
    ],
    languages: ['Python'],
    technologies: ['Telegram Mini Apps', 'Google Drive', 'PDF'],
  },
  {
    thumbnail: '/thumbs/invernadero.webp',
    id: 'invernadero', title: 'Domótica de invernadero', category: 'Domótica', artwork: 'greenhouse', featured: true,
    description: 'Un controlador en C++ regula la ventilación y la iluminación de un invernadero a escala. La maqueta integra sensores y actuadores en una placa Arduino Uno.',
    examples: [
      'El DHT22 mide la temperatura y la humedad del aire. Otros dos sensores registran la humedad del suelo y la luz.',
      'En ocho pruebas con lecturas simuladas, el ventilador se activó a partir de 17 °C. Ante una lectura de temperatura inválida, el controlador emitió una alerta y mantuvo el estado anterior del ventilador.',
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
    thumbnail: '/thumbs/lego-ev3.webp',
    id: 'lego-ev3', title: 'Robot de reparto LEGO EV3', category: 'Robótica', artwork: 'robot', featured: true, context: 'Proyecto en equipo',
    description: 'El operador selecciona un punto de recogida y un destino en un mapa interactivo. El robot LEGO EV3 calcula la ruta más corta y la convierte en maniobras para repartir paquetes en una ciudad a escala.',
    examples: [
      'La aplicación de escritorio en Java envía los pedidos por MQTT. El programa en Python calcula el recorrido mediante búsqueda en anchura y orienta al EV3 con los sensores de color y el giroscopio.',
      'En simulación, las 30 rutas posibles entre la base y los cinco destinos coincidieron con las distancias previstas.',
    ],
    gallery: [
      { src: '/projects/LegoE-mapa.jpg', alt: 'Mapa de reparto' },
      { src: '/projects/LegoE-pedido.jpg', alt: 'Confirmación del pedido' },
      { src: '/projects/LegoE-reparto.webp', alt: 'Cliente Swing con posiciones simuladas' },
    ],
    languages: ['Java', 'Python'],
    technologies: ['LEGO EV3', 'Swing', 'Pybricks', 'MQTT', 'BFS'], github: github + 'LegoEv3-FollowRoute-DeliverPackages', walkthrough: 'https://youtu.be/USjFG8ZzcyE',
    resource: { label: 'Ver memoria', url: github + 'LegoEv3-FollowRoute-DeliverPackages/blob/main/HowToMakeIt.pdf' },
  },
  {
    thumbnail: '/thumbs/solar-system.webp',
    id: 'solar-system', title: 'Solar System Explorer', category: 'Software', artwork: 'solar', featured: true,
    description: 'Este simulador 3D permite seguir diez cuerpos del sistema solar y cambiar de cámara sin interrumpir la animación. El motor gráfico en C++ y OpenGL calcula por separado la rotación de cada planeta y su desplazamiento orbital.',
    examples: [
      'La pantalla dividida permite comparar una misma órbita desde arriba, de lado y en perspectiva sin perder la posición de los planetas.',
      'Un grafo de escena organiza las piezas del satélite. Los paneles solares se pueden girar por separado mientras el satélite se desplaza.',
    ],
    gallery: [
      { src: '/projects/Solar-planta.png', alt: 'La Tierra desde arriba' },
      { src: '/projects/Solar-dividida.png', alt: 'Tres cámaras en pantalla dividida' },
      { src: '/projects/Solar-recorrido.webp', alt: 'Recorrido por el sistema solar' },
    ],
    languages: ['C++14'],
    technologies: ['OpenGL', 'FreeGLUT', 'CMake', 'LodePNG'], github: github + 'Solar-System-Explorer-OpenGL', walkthrough: 'https://youtu.be/zb7eA66MRnI',
    resource: { label: 'Ver memoria', url: github + 'Solar-System-Explorer-OpenGL/blob/master/Documentaci%C3%B3n%20.pdf' },
  },
  {
    thumbnail: '/thumbs/cableado.webp',
    id: 'cableado', title: 'Cableado estructurado para un edificio de oficinas', category: 'Sistemas y redes', artwork: 'blueprint', context: 'Proyecto ASIR',
    description: 'La propuesta define la red de voz, datos y Wi‑Fi de un edificio de tres plantas. Los planos, el pliego técnico y el presupuesto detallan dónde instalar cada toma y qué material requiere el tendido.',
    examples: [
      'Cada planta alberga ocho oficinas. Un enlace troncal de fibra óptica conecta los repartidores de las tres plantas.',
      'Los recorridos previstos suman 1.320 metros de cable de categoría 6. El presupuesto incluye la electrónica de red y los puntos de acceso inalámbricos.',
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
    description: 'Sistema de automatización doméstica que combina Raspberry Pi y Arduino para supervisar sensores y activar alarmas en la vivienda.',
    technologies: ['Raspberry Pi', 'Arduino', 'Sensores', 'Alarmas'],
  },
  {
    thumbnail: '/thumbs/portfolio.webp',
    id: 'portfolio', title: 'Portfolio personal', category: 'Web', artwork: 'blueprint',
    description: 'Este portfolio convierte la navegación en un escritorio retro. El explorador organiza los proyectos en carpetas y permite abrir, mover, minimizar y restaurar cada ficha en su propia ventana.',
    examples: [
      'El explorador permite buscar por tecnología y filtrar por categoría en español, inglés y francés.',
      'Una placa base interactiva vincula cada habilidad con un ejemplo de aplicación y su ficha técnica.',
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
    thumbnail: '/thumbs/connect-4.webp',
    id: 'connect-4', context: 'Proyecto en equipo', title: 'Connect 4 con IA', category: 'Videojuegos', artwork: 'connect',
    description: 'La versión de Conecta 4 en Java permite comparar dos estrategias en un mismo tablero. Un rival elige columnas al azar y el otro anticipa las respuestas del adversario con Minimax. También admite partidas entre dos personas.',
    examples: [
      'Minimax explora cuatro niveles de jugadas y respuestas. La evaluación puntúa las alineaciones horizontales, verticales y diagonales.',
      'La poda alfa-beta reduce el número de posiciones que la IA necesita evaluar al descartar ramas que ya no pueden cambiar la decisión.',
    ],
    gallery: [
      { src: '/projects/IA-Pl-ventana.png', alt: 'Tablero en Swing' },
      { src: '/projects/IA-Pl-partida.webp', alt: 'Tres turnos por jugador' },
      { src: '/projects/IA-Pl-columna.png', alt: 'Prueba de columna llena' },
    ],
    languages: ['Java'],
    technologies: ['Swing', 'Minimax', 'Poda alfa-beta'], github: github + 'IA-Player-for-Line-Up-4',
    resource: { label: 'Ver memoria', url: github + 'IA-Player-for-Line-Up-4/blob/main/Osuna-Ventura-RafaelGuion4.pdf' },
  },
  {
    thumbnail: '/thumbs/flappy-ia.webp',
    id: 'flappy-ia', context: 'Proyecto en equipo', title: 'Flappy Bird con IA', category: 'Videojuegos', artwork: 'flappy',
    description: 'Una población de 50 redes neuronales aprende a esquivar obstáculos en Flappy Bird. Cada agente decide cuándo impulsarse según su altura y la posición del siguiente hueco.',
    examples: [
      'Tres variantes del algoritmo permiten comparar cómo el cruce y la mutación modifican los pesos que recibe la siguiente generación.',
      'El análisis de 18.000 pesos con la mutación desactivada reveló un fallo en las dos variantes de cruce por intervalo. Ninguna transmitía pesos del segundo progenitor.',
    ],
    gallery: [
      { src: '/projects/Flapp-mutacion.png', alt: 'Variante de mutación' },
      { src: '/projects/Flapp-evolucion.webp', alt: 'Cruce y mutación en ejecución' },
      { src: '/projects/Flapp-resultados.svg', alt: 'Pesos heredados sin mutación' },
    ],
    languages: ['JavaScript'],
    technologies: ['HTML Canvas', 'Node.js', 'Algoritmos genéticos'], github: github + 'Flappy-Bird-AI-Genetic-Algorithms',
    resource: { label: 'Ver memoria', url: github + 'Flappy-Bird-AI-Genetic-Algorithms/blob/main/Osuna-Ventura-Rafael-Analisis-Guion3.pdf' },
  },
  {
    thumbnail: '/thumbs/qualityfood.webp',
    id: 'qualityfood', title: 'QualityFood', category: 'Software', artwork: 'connect', context: 'Modelado académico',
    description: 'QualityFood es el diseño funcional de una aplicación de nutrición. El modelo UML describe cómo identificar un alimento, consultar su composición y registrar las calorías consumidas.',
    examples: [
      'El diagrama de actividad muestra cómo identificar un producto al escanear su código de barras o introducir los datos a mano.',
      'Tres versiones editables en Visual Paradigm documentan la evolución de los requisitos y las interacciones necesarias para consultar y compartir recetas.',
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
    description: 'El análisis de seguridad cubre la protección de accesos, la información que exponen los metadatos y la recuperación de archivos. La verificación de las copias comprueba si el contenido restaurado coincide con el original.',
    examples: [
      'En un ensayo aparte se recuperó un CSV ficticio desde un ZIP y se comprobó su integridad con CRC y SHA-256.',
      'La documentación de Windows Server 2008 R2 detalla la programación de copias y las opciones de restauración del sistema.',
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
    description: 'Adaptación de Tomb Raider en Unity con la lógica del juego programada en C#.',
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
    'Los algoritmos en C++ utilizan punteros y recursividad para gestionar datos en memoria. Las simulaciones del 8085 y DLX muestran cómo se transfieren datos entre registros, memoria y puertos.',
    ['fundamentos-c', 'ensamblador'],
  ),
  practiceFolder(
    'lab-web', 'Desarrollo web y datos',
    'Las interfaces permiten consultar inventarios y filtrar catálogos. En el navegador, JavaScript procesa documentos XML. En el servidor, PHP y MySQLi recuperan los registros que alimentan las tablas y los formularios.',
    ['lenguajes-marcas', 'implantacion-web'],
  ),
  practiceFolder(
    'lab-db', 'Bases de datos y SQL',
    'El diseño de las bases de datos abarca desde el modelo relacional hasta las reglas que protegen la integridad de los registros. En MySQL, los procedimientos gestionan altas y los disparadores controlan los importes antes de guardarlos.',
    ['gestion-bbdd', 'admin-bbdd'],
  ),
  practiceFolder(
    'lab-sys', 'Sistemas y hardware',
    'La configuración de un servidor exige decidir qué recursos asignar a cada máquina virtual, quién puede acceder a los archivos y cómo proteger los datos ante el fallo de un disco. Las configuraciones documentadas combinan KVM, Active Directory, NAS y RAID.',
    ['admin-sistemas', 'hardware'],
  ),
  practiceFolder(
    'lab-net', 'Redes y seguridad',
    'La infraestructura de red se analiza en tres niveles. Las VLAN separan los equipos, DHCP y DNS permiten localizar servicios y los clústeres ayudan a mantenerlos disponibles cuando falla un nodo.',
    ['packet-tracer', 'servicios-red', 'redes'],
  ),
]

const grouped = new Set(folders.flatMap(folder => folder.practices))
export const projects = [
  ...entries.filter(entry => !entry.unpublished && !grouped.has(entry)),
  ...folders,
]
