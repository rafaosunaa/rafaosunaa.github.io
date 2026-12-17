import {
  AppWindow, Binary, Braces, CodeXml, Cpu, Database, DatabaseZap, FileClock,
  Gamepad2, HardDrive, HouseWifi, Network, Router, Salad, Server, ShieldCheck, Store,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Project } from '../data/projects'
import { useLanguage } from '../language'

// Short desktop labels. The list and project dialog retain the full titles.
const folders: Record<string, [string, string, LucideIcon?]> = {
  'lab-code': ['Programación y arquitectura', '#c4e7fa', Cpu],
  'lab-sys': ['Sistemas y hardware', '#ffda79', Server],
  'lab-net': ['Redes y seguridad', '#b9dfbd', Network],
  'lab-web': ['Desarrollo web y datos', '#ced4ed', CodeXml],
  'lab-db': ['Bases de datos y SQL', '#ff9878', Database],
  'gestion-agricola': ['Agro Telegram', '#c4e7fa'],
  invernadero: ['Invernadero', '#b9dfbd'],
  'lego-ev3': ['LEGO EV3', '#ff9878'],
  'solar-system': ['Solar System', '#202747'],
  cableado: ['Cableado ASIR', '#fff'],
  'domotica-hogar': ['Casa inteligente', '#ffda79', HouseWifi],
  webs: ['Desarrollo web', '#d2e8fb', AppWindow],
  'connect-4': ['Connect 4 IA', '#ffab92'],
  'flappy-ia': ['Flappy Bird IA', '#a8e7de'],
  qualityfood: ['QualityFood', '#e3ec96', Salad],
  redes: ['Seguridad', '#202747', ShieldCheck],
  'packet-tracer': ['Packet Tracer', '#c0d5fa', Network],
  'servicios-red': ['Servicios de red', '#ffc192', Router],
  'admin-sistemas': ['Sistemas', '#ced4ed', Server],
  'implantacion-web': ['WordPress y PHP', '#c4e7fa', AppWindow],
  'lenguajes-marcas': ['HTML y XML', '#ff9878', CodeXml],
  'gestion-bbdd': ['Consultas SQL', '#b9dfbd', Database],
  'admin-bbdd': ['Admin. BBDD', '#202747', DatabaseZap],
  hardware: ['Hardware y RAID', '#ffda79', HardDrive],
  ensamblador: ['Intel 8085', '#b3d3f0', Cpu],
  'fundamentos-c': ['C++', '#202747', Binary],
  emprendimiento: ['BOSS', '#f8ae93', Store],
  unity: ['Tomb Raider', '#c5c0ef', Gamepad2],
  'otro-videojuego': ['Próximo juego', '#d9e3ec', FileClock],
}

export function folderName(project: Project) {
  return folders[project.id]?.[0] ?? project.title
}

export function ProjectFolder({ project, children }: { project: Project; children: ReactNode }) {
  const { t } = useLanguage()
  const [, color, Icon] = folders[project.id] ?? [project.title, '#d2e8fb', Braces]
  return <>
    <span className="folder" aria-hidden="true">
      <span className="folder-back"/>
      <span className="folder-sheet"/>
      <span className="folder-preview" style={{ backgroundColor: color, color: color === '#202747' ? '#fff' : undefined }}>
        {Icon && !project.gallery?.length ? <><Icon strokeWidth={1.7}/><span className="preview-lines"/></> : children}
      </span>
      <span className="folder-front"/>
    </span>
    <span className="catalog-name">{t(folderName(project))}</span>
  </>
}
