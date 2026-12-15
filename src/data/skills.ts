export interface SkillGroup {
  title: string
  items: string[]
}

export const skills: SkillGroup[] = [
  { title: 'Lenguajes de programación', items: ['C', 'C++', 'Java', 'JavaScript', 'PHP', 'Python', 'C#'] },
  { title: 'Desarrollo web', items: ['HTML5', 'CSS3', 'WordPress'] },
  { title: 'Sistemas operativos', items: ['Windows', 'Linux', 'macOS', 'KVM', 'Active Directory'] },
  { title: 'Redes', items: ['TCP/IP', 'Equipos Cisco', 'VLAN', 'BIND9', 'DHCP'] },
  { title: 'Ciberseguridad', items: ['Firewalls', 'VPN', 'Proxies', 'Virtualización', 'Alta disponibilidad'] },
  { title: 'Bases de datos', items: ['MySQL', 'SQL', 'Procedimientos almacenados', 'Disparadores'] },
  { title: 'Domótica', items: ['Arduino', 'Raspberry Pi', 'Sensores', 'Alarmas'] },
  { title: 'Herramientas de desarrollo', items: ['Git', 'GitHub', 'PowerShell', 'Shell Script', 'Unity'] },
  { title: 'Otras tecnologías', items: ['Lego EV3', 'OpenGL', 'Adobe Photoshop', 'Hardware y mantenimiento'] },
]
