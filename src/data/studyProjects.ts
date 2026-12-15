import type { Project } from './projects'

const github = 'https://github.com/rafaosunaa/'

export const studyProjects: Project[] = [
  {
    id: 'packet-tracer', title: 'Diseño y simulación de redes Cisco', category: 'Sistemas y redes', artwork: 'network', context: 'Prácticas ASIR',
    description: 'Configuración de switches y simulación de topologías en Cisco Packet Tracer. El repositorio incluye las memorias y los archivos .pkt de las prácticas.',
    examples: [
      'Conecté cuatro ordenadores a dos switches y configuré un enlace troncal para transportar dos VLAN entre ambos.',
      'Comprobé con ping qué equipos podían comunicarse. Al cambiar un puerto de VLAN, dos equipos que antes se alcanzaban dejaron de hacerlo.',
    ],
    technologies: ['Cisco', 'Packet Tracer', 'VLAN'], github: github + 'Network-Planning-and-Administration-ASIR',
    resource: { label: 'Ver práctica de VLAN', url: github + 'Network-Planning-and-Administration-ASIR/blob/main/practica%202%20cisco/Practica2Cisco-RafaelOsunaVentura.pdf' },
  },
  {
    id: 'servicios-red', title: 'Servicios de red e Internet', category: 'Sistemas y redes', artwork: 'network', context: 'Prácticas ASIR',
    description: 'Instalación y configuración de servicios de red, desde la asignación de direcciones y la resolución de nombres hasta el acceso remoto.',
    examples: [
      'Configuré la asignación de direcciones con DHCP y la resolución directa e inversa de nombres con BIND9.',
      'Las memorias recogen prácticas de correo, HTTP, SSH y análisis con Wireshark, además de dos laboratorios de clúster en Debian y Windows Server.',
    ],
    technologies: ['BIND9', 'DHCP', 'SSH', 'Wireshark'], github: github + 'Network-and-Internet-Services-ASIR',
    resource: { label: 'Ver memoria', url: github + 'Network-and-Internet-Services-ASIR/blob/main/DNS-RafaelOsunaVentura/DNSBIND9-RafaelOsunaVentura.pdf' },
  },
  {
    id: 'admin-sistemas', title: 'Administración de sistemas y almacenamiento', category: 'Sistemas y redes', artwork: 'network', context: 'Prácticas ASIR',
    description: 'Administración de usuarios, virtualización y almacenamiento compartido en entornos de laboratorio.',
    examples: [
      'Trabajé con usuarios de Active Directory y máquinas virtuales KVM. También comparé la configuración de RAID en Windows y Ubuntu.',
      'Para el almacenamiento en red documenté dos prácticas, una con Raspberry Pi y otra con FreeNAS.',
    ],
    technologies: ['Active Directory', 'KVM', 'RAID', 'Raspberry Pi', 'FreeNAS'], github: github + 'Operating-Systems-Administration-ASIR',
    resource: { label: 'Ver memoria', url: github + 'Operating-Systems-Administration-ASIR/blob/main/NasRaspberry-RafaelOsunaVentura.pdf' },
  },
  {
    id: 'implantacion-web', title: 'Implantación de aplicaciones web', category: 'Web', artwork: 'agriculture', context: 'Prácticas ASIR',
    description: 'Prácticas de personalización de WordPress y pequeños ejercicios en PHP que conectan la web con una base de datos para consultar y presentar registros.',
    examples: [
      'Personalicé sitios de WordPress y documenté el proceso en dos memorias.',
      'En los ejercicios de PHP usé MySQLi para crear una tabla de empleados, insertar registros y consultar los apellidos.',
    ],
    technologies: ['WordPress', 'PHP', 'MySQL', 'MySQLi'], github: github + 'Deployment-of-web-applications-ASIR',
    resource: { label: 'Ver memoria', url: github + 'Deployment-of-web-applications-ASIR/blob/main/WordPress3-RafaelOsunaVentura.pdf' },
  },
  {
    id: 'lenguajes-marcas', title: 'Interfaces y lenguajes de marcas', category: 'Web', artwork: 'agriculture', context: 'Prácticas ASIR',
    description: 'Colección de ejercicios de HTML, CSS, XML y JavaScript. Incluye un visor de imágenes y una práctica de tres en raya.',
    examples: [
      'El visor separa las miniaturas y la imagen seleccionada en dos paneles HTML para mantener la galería a la vista.',
      'El repositorio también incluye un tres en raya y ejercicios que combinan documentos XML con JavaScript.',
    ],
    technologies: ['HTML', 'CSS', 'XML', 'JavaScript'], github: github + 'Markup-Language-ASIR',
    resource: { label: 'Ver código', url: github + 'Markup-Language-ASIR/blob/main/visordeimagenes/Visordeimagenes.html' },
  },
  {
    id: 'gestion-bbdd', title: 'Modelado y consulta de bases de datos', category: 'Sistemas y redes', artwork: 'network', context: 'Prácticas ASIR',
    description: 'Ejercicios de diseño entidad-relación, normalización y consultas SQL.',
    examples: [
      'Partí de diagramas entidad-relación y ejercicios de normalización antes de trabajar con consultas sobre empleados.',
      'Las consultas calculan la antigüedad a partir de la fecha de contratación y muestran un texto alternativo cuando la comisión es nula.',
    ],
    technologies: ['SQL', 'Modelo entidad-relación', 'Normalización'], github: github + 'Database-management-ASIR',
    resource: { label: 'Ver memoria', url: github + 'Database-management-ASIR/blob/main/CONSULTAS%202.pdf' },
  },
  {
    id: 'admin-bbdd', title: 'Administración de bases de datos', category: 'Sistemas y redes', artwork: 'network', context: 'Prácticas ASIR',
    description: 'Prácticas avanzadas de SQL con procedimientos almacenados y disparadores para automatizar tareas dentro de la base de datos.',
    examples: [
      'En una base de datos bancaria de prácticas, un procedimiento inserta clientes y contempla el caso de claves duplicadas.',
      'Un disparador limita los importes al intervalo de 0 a 100 antes de actualizar la tabla de movimientos.',
    ],
    technologies: ['SQL', 'Procedimientos almacenados', 'Disparadores'], github: github + 'Administration-of-database-management-systems-ASIR',
    resource: { label: 'Ver código', url: github + 'Administration-of-database-management-systems-ASIR/blob/main/disparador1.sql' },
  },
  {
    id: 'hardware', title: 'Hardware, RAID y presupuesto de un PC', category: 'Sistemas y redes', artwork: 'blueprint', context: 'Prácticas ASIR',
    description: 'Prácticas sobre presupuestos de equipos, servidores de almacenamiento, RAID, puertas lógicas y uso del multímetro.',
    examples: [
      'Preparé un presupuesto de PC por componentes y estudié distintas configuraciones RAID y servidores de almacenamiento.',
      'Las prácticas de electrónica incluyen mediciones con multímetro y ejercicios de puertas lógicas.',
    ],
    technologies: ['Hardware', 'RAID', 'Almacenamiento'], github: github + 'Hardware-Fundamentals-ASIR',
    resource: { label: 'Ver memoria', url: github + 'Hardware-Fundamentals-ASIR/blob/main/PresupuestoPC-RafaOsunaVentura.pdf' },
  },
  {
    id: 'ensamblador', title: 'Arquitectura de computadores con el 8085', category: 'Software', artwork: 'blueprint', context: 'Prácticas universitarias',
    description: 'Ejercicios de programación en ensamblador y simulación para estudiar cómo ejecuta instrucciones un microprocesador Intel 8085.',
    examples: [
      'Los ejercicios del 8085 se conservan en archivos de simulación para revisar la ejecución de las instrucciones.',
      'Otro bloque trabaja con ensamblador DLX. En el ejemplo enlazado se cargan dos números en registros, se dividen y se guarda el resultado en memoria.',
    ],
    technologies: ['Ensamblador', 'Intel 8085', 'DLX', 'Simulación'], github: github + 'Assembly-language-8085-Computer-Architecture',
    resource: { label: 'Ver código', url: github + 'Assembly-language-8085-Computer-Architecture/blob/main/Bloque1/ejercicio4.s' },
  },
  {
    id: 'fundamentos-c', title: 'Fundamentos de programación en C++', category: 'Software', artwork: 'connect', context: 'Prácticas universitarias',
    description: 'Ejercicios en C++ sobre funciones, estructuras de datos, punteros, memoria dinámica y recursividad.',
    examples: [
      'El validador de sudoku comprueba por separado cada fila, columna y bloque de nueve casillas.',
      'Otros ejercicios trabajan con matrices, reservan memoria para vectores y resuelven problemas recursivos, como detectar palíndromos.',
    ],
    technologies: ['C++', 'Punteros', 'Memoria dinámica', 'Recursividad'], github: github + 'Fundamentals-of-Programming-in-C',
    resource: { label: 'Ver código', url: github + 'Fundamentals-of-Programming-in-C/blob/main/Tema6-Funciones/sudoku.cc' },
  },
  {
    id: 'emprendimiento', title: 'BOSS · Proyecto de emprendimiento', category: 'Otros', artwork: 'blueprint', context: 'Proyecto ASIR',
    description: 'Propuesta académica de negocio para un local de ocio en Córdoba, con análisis de mercado y una propuesta de organización del espacio.',
    examples: [
      'Para la propuesta de BOSS, en Córdoba, planteé dos ambientes dentro del mismo local, uno para bailar y otro para conversar.',
      'El plan relaciona el público objetivo y la demanda local con la distribución del espacio.',
    ],
    technologies: ['Plan de empresa', 'Análisis de mercado'], github: github + 'Business-and-entrepreneurship-ASIR',
    resource: { label: 'Ver memoria', url: github + 'Business-and-entrepreneurship-ASIR/blob/main/final_project.pdf' },
  },
]
