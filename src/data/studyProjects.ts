import type { Project } from './projects'

const github = 'https://github.com/rafaosunaa/'

export const studyProjects: Project[] = [
  {
    id: 'packet-tracer', title: 'Diseño y simulación de redes Cisco', category: 'Sistemas y redes', artwork: 'network', context: 'Prácticas ASIR',
    description: 'Tres topologías en Cisco Packet Tracer muestran cómo separar los equipos de distintas aulas en redes virtuales sin duplicar la infraestructura física.',
    examples: [
      'En una de las topologías, cuatro equipos se reparten entre dos switches unidos por un enlace troncal que transporta dos VLAN.',
      'Las pruebas de conectividad con ping confirmaron que al reasignar un puerto a otra VLAN, dos equipos que antes se comunicaban quedaron aislados.',
    ],
    gallery: [
      { src: '/projects/vlan-puertos.webp', alt: 'Asignación de puertos del switch' },
    ],
    technologies: ['Cisco', 'Packet Tracer', 'VLAN', 'Ethernet'], github: github + 'Network-Planning-and-Administration-ASIR',
    resource: { label: 'Ver práctica de VLAN', url: github + 'Network-Planning-and-Administration-ASIR/blob/main/practica%202%20cisco/Practica2Cisco-RafaelOsunaVentura.pdf' },
  },
  {
    id: 'servicios-red', title: 'Servicios de red e Internet', category: 'Sistemas y redes', artwork: 'network', context: 'Prácticas ASIR',
    description: 'La documentación sigue el acceso a un sitio web desde la configuración IP del cliente hasta la respuesta del servidor HTTP. Esta secuencia permite distinguir un fallo de conectividad de un problema de resolución de nombres.',
    examples: [
      'DHCP asigna las direcciones IP y BIND9 resuelve tanto los nombres de dominio como las consultas inversas a partir de una dirección.',
      'El análisis de disponibilidad compara un clúster en Debian con Corosync, Pacemaker y Apache con otro en Windows Server.',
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
    description: 'La administración del entorno combina virtualización con KVM, gestión de identidades en Active Directory y almacenamiento compartido para los usuarios de la red.',
    examples: [
      'La comparación entre Windows y Ubuntu detalla cómo crear y supervisar conjuntos RAID desde las herramientas de cada sistema.',
      'El servidor NAS utiliza una Raspberry Pi y Samba para compartir archivos en la red local. La documentación también aborda la configuración de FreeNAS.',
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
    description: 'La interfaz de inventario permite identificar productos con pocas existencias. PHP consulta la base de datos mediante MySQLi y presenta los resultados en tablas y listas desplegables.',
    examples: [
      'La consulta filtra en el servidor los productos con menos de 100 unidades. Las filas alternan de color para facilitar la lectura de las cantidades.',
      'El selector se genera a partir de los nombres de producto que devuelve la consulta SQL.',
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
    description: 'El catálogo permite consultar productos por categoría sin recargar la página. JavaScript lee los datos de un archivo XML y actualiza la tabla cada vez que cambia la selección.',
    examples: [
      'El visor separa las miniaturas y la imagen seleccionada en dos paneles HTML para mantener la galería a la vista.',
      'El formulario genera un campo por cada elemento del XML. Los esquemas XSD permiten validar la estructura de los documentos y las transformaciones XSLT definen su presentación.',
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
    description: 'El modelo relacional organiza los datos de empleados para consultar su antigüedad y sus comisiones mediante SQL.',
    examples: [
      'Los diagramas entidad-relación definen los vínculos entre los datos. La normalización permite reducir la información duplicada entre tablas.',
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
    description: 'La lógica de validación reside en MySQL. Un conjunto de 50 scripts reúne procedimientos, disparadores y mecanismos para comunicar errores a la aplicación.',
    examples: [
      'En un entorno bancario simulado, el procedimiento de alta de clientes incorpora un manejador de errores para claves duplicadas.',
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
    description: 'La propuesta de configuración de un PC relaciona compatibilidad, coste y capacidad de almacenamiento. El análisis de RAID compara el espacio útil y la tolerancia a fallos de cada configuración.',
    examples: [
      'El presupuesto desglosa nueve partidas para identificar el coste de la plataforma, los gráficos, el almacenamiento y la alimentación.',
      'La verificación electrónica combina mediciones con multímetro y simulaciones de puertas lógicas para contrastar las salidas con sus tablas de verdad.',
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
    description: 'La simulación del Intel 8085 permite seguir cómo una instrucción modifica los registros y los puertos de salida. El código en ensamblador DLX muestra cómo interviene la memoria en una operación aritmética.',
    examples: [
      'El comparador del 8085 escribe el mayor de dos valores en el puerto de salida. Si ambos son iguales, devuelve FF en hexadecimal.',
      'La rutina DLX carga los operandos en registros, ejecuta la división y guarda el resultado en memoria.',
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
    description: 'La colección de algoritmos en C++ incluye un validador de sudokus y un detector de palíndromos. Ambos muestran cómo elegir una estructura de datos y dividir la solución en funciones.',
    examples: [
      'El validador de sudoku comprueba por separado cada fila, columna y bloque de nueve casillas.',
      'La compilación individual de 213 archivos fuente con G++ produjo 203 ejecutables independientes.',
    ],
    gallery: [
      { src: '/projects/Funda-resultados.svg', alt: 'Resultados de compilación con G++' },
    ],
    languages: ['C++'],
    technologies: ['GCC', 'Punteros', 'Memoria dinámica', 'Recursividad'], github: github + 'Fundamentals-of-Programming-in-C',
    resource: { label: 'Ver código', url: github + 'Fundamentals-of-Programming-in-C/blob/main/Tema6-Funciones/sudoku.cc' },
  },
  {
    thumbnail: '/thumbs/emprendimiento.webp',
    id: 'emprendimiento', title: 'BOSS · Proyecto de emprendimiento', category: 'Otros', artwork: 'blueprint', context: 'Proyecto ASIR',
    description: 'BOSS es un plan de negocio para un local de ocio nocturno en el centro de Córdoba. El análisis de mercado orienta la elección del espacio, la organización del equipo y las necesidades de financiación.',
    examples: [
      'El plano separa la pista de baile de una zona destinada a la conversación para ofrecer dos ambientes en el mismo local.',
      'El organigrama distribuye las responsabilidades del equipo y complementa el estudio de la forma jurídica y la financiación inicial.',
    ],
    gallery: [
      { src: '/projects/Busin-plano.jpg', alt: 'Plano del local de BOSS' },
      { src: '/projects/Busin-organizacion.jpg', alt: 'Organigrama de BOSS' },
    ],
    technologies: ['Plan de empresa', 'Análisis de mercado'], github: github + 'Business-and-entrepreneurship-ASIR',
    resource: { label: 'Ver memoria', url: github + 'Business-and-entrepreneurship-ASIR/blob/main/final_project.pdf' },
  },
]
