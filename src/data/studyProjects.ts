import type { Project } from './projects'

const github = 'https://github.com/rafaosunaa/'

export const studyProjects: Project[] = [
  {
    id: 'packet-tracer', title: 'Diseño y simulación de redes Cisco', category: 'Sistemas y redes', artwork: 'network', context: 'Prácticas ASIR',
    description: 'Preparé tres escenarios en Packet Tracer para pasar de configurar un switch a separar los equipos de distintas aulas en redes virtuales.',
    examples: [
      'Conecté cuatro ordenadores a dos switches y configuré un enlace troncal para transportar dos VLAN entre ambos.',
      'Comprobé con ping qué equipos podían comunicarse. Al cambiar un puerto de VLAN, dos equipos que antes se alcanzaban dejaron de hacerlo.',
    ],
    gallery: [
      { src: '/projects/vlan-puertos.webp', alt: 'Asignación de puertos del switch' },
    ],
    technologies: ['Cisco', 'Packet Tracer', 'VLAN', 'Ethernet'], github: github + 'Network-Planning-and-Administration-ASIR',
    resource: { label: 'Ver práctica de VLAN', url: github + 'Network-Planning-and-Administration-ASIR/blob/main/practica%202%20cisco/Practica2Cisco-RafaelOsunaVentura.pdf' },
  },
  {
    id: 'servicios-red', title: 'Servicios de red e Internet', category: 'Sistemas y redes', artwork: 'network', context: 'Prácticas ASIR',
    description: 'En dieciséis prácticas seguí el recorrido de una petición web, desde que el equipo recibe una IP por DHCP hasta que resuelve el nombre por DNS y accede al servidor HTTP.',
    examples: [
      'Configuré la asignación de direcciones con DHCP y la resolución directa e inversa de nombres con BIND9.',
      'Para estudiar la continuidad del servicio, documenté un clúster en Debian con Corosync, Pacemaker y Apache y otro en Windows Server.',
    ],
    gallery: [
      { src: '/projects/dns-directa.webp', alt: 'Zona DNS directa en BIND9' },
      { src: '/projects/dns-inversa.webp', alt: 'Zona DNS inversa' },
    ],
    technologies: ['BIND9', 'DHCP', 'SSH', 'Wireshark', 'Corosync'], github: github + 'Network-and-Internet-Services-ASIR',
    resource: { label: 'Ver memoria', url: github + 'Network-and-Internet-Services-ASIR/blob/main/DNS-RafaelOsunaVentura/DNSBIND9-RafaelOsunaVentura.pdf' },
  },
  {
    id: 'admin-sistemas', title: 'Administración de sistemas y almacenamiento', category: 'Sistemas y redes', artwork: 'network', context: 'Prácticas ASIR',
    description: 'Once prácticas sobre cómo crear máquinas virtuales, gestionar quién puede acceder a ellas y organizar el almacenamiento compartido.',
    examples: [
      'Trabajé con usuarios de Active Directory y máquinas virtuales KVM. También comparé la configuración de RAID en Windows y Ubuntu.',
      'Configuré un NAS con Raspberry Pi y Samba y estudié cómo compartir archivos con FreeNAS.',
    ],
    gallery: [
      { src: '/projects/raid-creacion.webp', alt: 'Creación de un RAID 1 en Ubuntu' },
      { src: '/projects/raid-sincronizacion.webp', alt: 'Discos del conjunto RAID' },
    ],
    technologies: ['Active Directory', 'KVM', 'RAID', 'Raspberry Pi', 'Samba', 'FreeNAS'], github: github + 'Operating-Systems-Administration-ASIR',
    resource: { label: 'Ver memoria', url: github + 'Operating-Systems-Administration-ASIR/blob/main/NasRaspberry-RafaelOsunaVentura.pdf' },
  },
  {
    id: 'implantacion-web', title: 'Implantación de aplicaciones web', category: 'Web', artwork: 'agriculture', context: 'Prácticas ASIR',
    description: 'En cinco ejercicios con PHP y MySQLi convertí los resultados de consultas SQL en tablas de inventario y listas desplegables.',
    examples: [
      'La primera y la última vista muestran productos con menos de 100 unidades. En la última alterné el color de las filas para facilitar la lectura.',
      'En los ejercicios de PHP usé MySQLi para crear una tabla de empleados, insertar registros y consultar los apellidos.',
    ],
    gallery: [
      { src: '/projects/Deplo-filas.png', alt: 'Existencias por producto' },
      { src: '/projects/Deplo-selector.png', alt: 'Selector generado con PHP' },
      { src: '/projects/Deplo-stock.png', alt: 'Primera tabla de inventario' },
    ],
    languages: ['PHP', 'SQL', 'HTML'],
    technologies: ['MySQLi', 'MariaDB', 'WordPress'], github: github + 'Deployment-of-web-applications-ASIR',
    resource: { label: 'Ver memoria', url: github + 'Deployment-of-web-applications-ASIR/blob/main/WordPress3-RafaelOsunaVentura.pdf' },
  },
  {
    id: 'lenguajes-marcas', title: 'Interfaces y lenguajes de marcas', category: 'Web', artwork: 'agriculture', context: 'Prácticas ASIR',
    description: 'Creé un catálogo que lee datos de un archivo XML. Al elegir una categoría, JavaScript filtra los productos y reconstruye la tabla en el navegador.',
    examples: [
      'El visor separa las miniaturas y la imagen seleccionada en dos paneles HTML para mantener la galería a la vista.',
      'Otro ejercicio genera un campo de formulario por cada elemento del XML. También trabajé con transformaciones XSLT y validación de esquemas XSD.',
    ],
    gallery: [
      { src: '/projects/Marku-catalogo.png', alt: 'Catálogo XML filtrado por categoría' },
      { src: '/projects/Marku-formulario.png', alt: 'Formulario generado desde XML' },
      { src: '/projects/Marku-piezas.png', alt: 'Tabla HTML de herramientas' },
    ],
    languages: ['HTML', 'CSS', 'JavaScript', 'XML', 'XSLT'],
    technologies: ['XSD'], github: github + 'Markup-Language-ASIR',
    resource: { label: 'Ver código', url: github + 'Markup-Language-ASIR/blob/main/visordeimagenes/Visordeimagenes.html' },
  },
  {
    id: 'gestion-bbdd', title: 'Modelado y consulta de bases de datos', category: 'Sistemas y redes', artwork: 'network', context: 'Prácticas ASIR',
    description: 'Diseñé modelos relacionales y escribí consultas SQL para extraer información de empleados. El repositorio también reúne 47 programas independientes de consola en C y C++.',
    examples: [
      'Partí de diagramas entidad-relación y ejercicios de normalización antes de trabajar con consultas sobre empleados.',
      'Las consultas calculan la antigüedad a partir de la fecha de contratación y muestran un texto alternativo cuando la comisión es nula.',
    ],
    gallery: [
      { src: '/projects/Datab-resultados.svg', alt: 'Compilación de 47 programas independientes' },
    ],
    languages: ['SQL', 'C', 'C++'],
    technologies: ['GCC', 'Modelo entidad-relación', 'Normalización'], github: github + 'Database-management-ASIR',
    resource: { label: 'Ver memoria', url: github + 'Database-management-ASIR/blob/main/CONSULTAS%202.pdf' },
  },
  {
    id: 'admin-bbdd', title: 'Administración de bases de datos', category: 'Sistemas y redes', artwork: 'network', context: 'Prácticas ASIR',
    description: 'En 50 scripts de MySQL exploré cómo aplicar reglas desde el servidor, tratar duplicados y comunicar errores a la aplicación.',
    examples: [
      'En una base de datos bancaria de prácticas, un procedimiento inserta clientes y contempla el caso de claves duplicadas.',
      'En la prueba del disparador, al actualizar un movimiento con −2 se guardó 0. Al enviar 1000 se guardó 100 y los valores intermedios se conservaron.',
    ],
    gallery: [
      { src: '/projects/Admin-resultados.svg', alt: 'Creación de rutinas en MariaDB' },
    ],
    languages: ['SQL'],
    technologies: ['MySQL', 'MariaDB', 'Procedimientos almacenados', 'Disparadores'], github: github + 'Administration-of-database-management-systems-ASIR',
    resource: { label: 'Ver código', url: github + 'Administration-of-database-management-systems-ASIR/blob/main/disparador1.sql' },
  },
  {
    id: 'hardware', title: 'Hardware, RAID y presupuesto de un PC', category: 'Sistemas y redes', artwork: 'blueprint', context: 'Prácticas ASIR',
    description: 'En doce documentos estudié cómo comprobar un circuito, elegir componentes compatibles para un PC y comparar la capacidad útil y la tolerancia a fallos de distintos niveles RAID.',
    examples: [
      'Preparé un presupuesto de PC por componentes y estudié distintas configuraciones RAID y servidores de almacenamiento.',
      'Las prácticas de electrónica incluyen mediciones con multímetro y ejercicios de puertas lógicas.',
    ],
    gallery: [
      { src: '/projects/logica-circuito.webp', alt: 'Circuito de puertas lógicas' },
      { src: '/projects/logica-inversores.webp', alt: 'Combinación de puertas AND, OR y NOT' },
    ],
    technologies: ['Hardware', 'RAID', 'Almacenamiento'], github: github + 'Hardware-Fundamentals-ASIR',
    resource: { label: 'Ver memoria', url: github + 'Hardware-Fundamentals-ASIR/blob/main/PresupuestoPC-RafaOsunaVentura.pdf' },
  },
  {
    id: 'ensamblador', title: 'Arquitectura de computadores con el 8085', category: 'Software', artwork: 'blueprint', context: 'Prácticas universitarias',
    description: 'Ejercicios de programación en ensamblador y simulación para estudiar cómo ejecuta instrucciones un microprocesador Intel 8085.',
    examples: [
      'En uno de los ocho ejercicios del 8085, el programa compara dos entradas. Si recibe 03 y 07, escribe 07 en el puerto de salida. Si ambas valen 04, escribe FF.',
      'Otro bloque trabaja con ensamblador DLX. En el ejemplo enlazado se cargan dos números en registros, se dividen y se guarda el resultado en memoria.',
    ],
    gallery: [
      { src: '/projects/Assem-puerto.svg', alt: 'Traza hexadecimal del puerto de salida' },
    ],
    languages: ['Ensamblador'],
    technologies: ['Intel 8085', 'DLX', 'SuperDLX'], github: github + 'Assembly-language-8085-Computer-Architecture',
    resource: { label: 'Ver código', url: github + 'Assembly-language-8085-Computer-Architecture/blob/main/Bloque1/ejercicio4.s' },
  },
  {
    id: 'fundamentos-c', title: 'Fundamentos de programación en C++', category: 'Software', artwork: 'connect', context: 'Prácticas universitarias',
    description: 'Reuní 213 archivos de C++ que van desde bucles hasta recursividad y memoria dinámica. Al compilarlos por separado con G++, se generaron 203 ejecutables.',
    examples: [
      'El validador de sudoku comprueba por separado cada fila, columna y bloque de nueve casillas.',
      'Otros ejercicios trabajan con matrices, reservan memoria para vectores y resuelven problemas recursivos, como detectar palíndromos.',
    ],
    gallery: [
      { src: '/projects/Funda-resultados.svg', alt: 'Resultados de compilación con G++' },
    ],
    languages: ['C++'],
    technologies: ['GCC', 'Punteros', 'Memoria dinámica', 'Recursividad'], github: github + 'Fundamentals-of-Programming-in-C',
    resource: { label: 'Ver código', url: github + 'Fundamentals-of-Programming-in-C/blob/main/Tema6-Funciones/sudoku.cc' },
  },
  {
    id: 'emprendimiento', title: 'BOSS · Proyecto de emprendimiento', category: 'Otros', artwork: 'blueprint', context: 'Proyecto ASIR',
    description: 'Propuesta académica de negocio para un local de ocio en Córdoba, con análisis de mercado y una propuesta de organización del espacio.',
    examples: [
      'Para la propuesta de BOSS, en Córdoba, planteé dos ambientes dentro del mismo local, uno para bailar y otro para conversar.',
      'Relacioné el plano del local con el reparto de tareas, la forma jurídica y las necesidades de financiación para abrir el negocio.',
    ],
    gallery: [
      { src: '/projects/Busin-plano.jpg', alt: 'Plano del local de BOSS' },
      { src: '/projects/Busin-organizacion.jpg', alt: 'Organigrama de BOSS' },
    ],
    technologies: ['Plan de empresa', 'Análisis de mercado'], github: github + 'Business-and-entrepreneurship-ASIR',
    resource: { label: 'Ver memoria', url: github + 'Business-and-entrepreneurship-ASIR/blob/main/final_project.pdf' },
  },
]
