# Un portfolio en forma de escritorio

![React · TypeScript · Vite · GSAP · Tailwind CSS](docs/images/tecnologias.svg)

La portada arranca como un ordenador clásico. Tras el arranque, el visitante puede explorar el catálogo, abrir fichas en ventanas y consultar formación, experiencia y habilidades. La ilustración del equipo y la placa base está construida en SVG.

<p align="center">
<img src="docs/images/portada.png" alt="Inicio en escritorio" width="73%"> <img src="docs/images/movil.png" alt="Inicio móvil" width="24%"><br>
<img src="docs/images/proyectos.png" alt="Catálogo de proyectos" width="73%"> <img src="docs/images/menu.png" alt="Menú móvil" width="24%"><br>
<img src="docs/images/404.png" alt="Página de error" width="64%">
</p>

_Capturas locales de la compilación de producción con Chrome y Playwright._

## Componentes y decisiones técnicas

| Componente | Responsabilidad y comportamiento |
|:---|:---|
| [Composición](src/App.tsx) | Reúne las secciones y la cabecera. La navegación móvil mantiene su propio estado de apertura y los enlaces internos dirigen al visitante a cada sección. |
| [Explorador](src/components/Projects.tsx) | El componente mantiene categoría, consulta, selección y ventanas minimizadas. La lista de destacados procede de las mismas fichas que usa el catálogo. |
| [Modelo de contenido](src/data/projects.ts) | El tipo `Project` reúne identificador, categoría, descripción, tecnologías y representación gráfica. `studyProjects.ts` amplía el catálogo académico. |
| [Idiomas](src/language.tsx) | La selección de español, inglés o francés se integra con los textos de `translations.ts`. Los estilos residen en `src/styles/` y los recursos estáticos en `public/`. |
| [Entrega](vite.config.ts) | Vite procesa la página principal y la 404. El middleware local atiende rutas desconocidas con la página de error. El flujo de Pages usa Node 24 y publica el contenido compilado de `dist/`. |

**Material complementario** · [pages.yml](.github/workflows/pages.yml)

## Funcionamiento

```mermaid
flowchart LR
    A["Inicio y navegación"] --> B["Explorador de proyectos"]
    B --> C["Ficha en ventana"]
    C --> D["Recursos del proyecto"]
    B --> E["Filtros y búsqueda"]
    E --> C
```

## Preparación y ejecución

Usa Node.js 24 y npm. Desde la raíz ejecuta `npm ci`, `npm run dev` y abre la dirección local indicada por Vite. Con `npm run build` se validan los tipos y se genera la distribución. `npm run preview` permite revisarla. También puedes visitar el [sitio publicado](https://rafaelosuna.dev/).

### Dominio y publicación

El portfolio se sirve desde la raíz de [rafaelosuna.dev](https://rafaelosuna.dev/). Mantengo el dominio personalizado en GitHub Pages, en Settings → Pages → Custom domain. Con GitHub Actions, esa configuración es la que determina el dominio. Vite copia `public/CNAME`, `robots.txt` y `sitemap.xml` a la raíz de `dist/`. Antes de publicar, el flujo comprueba que el dominio configurado en Pages y los archivos de la compilación coincidan.

El sitemap incluye la portada y la página de privacidad. Las secciones comparten la misma URL canónica y la página 404 lleva `noindex`.

### Ejemplo de uso

Pulsa Intro durante el arranque y selecciona Proyectos. En móvil abre Menú para ver los destinos disponibles. Para añadir una ficha en una futura revisión, comprueba que la categoría pertenece al catálogo y que el identificador es único.

## Un recorrido por el escritorio

![Detalle del proyecto de reparto EV3 en la compilación local](docs/images/detalle.png)

| Interacción con Playwright | Resultado observado |
|:---|:---|
| Cambiar entre inglés, francés y español | El título cambia a `Projects`, `Projets` y `Proyectos`. |
| Combinar Robótica con `ev3` | Queda una ficha. Se puede pasar a lista y abrirla con Intro. |
| Buscar un término ausente | El recuento cae a cero. |
| Minimizar y restaurar | A 1440 × 900, la sección `#sobre-mi` interceptó dos intentos con el puntero. Intro restauró la ventana y Escape la cerró. |
| Menú a 390 × 844 | Escape cerró la navegación móvil. |

La prueba HTTP se hizo contra la vista previa de Vite. El alojamiento público puede tener reglas de redirección diferentes. El componente `DownloadCV` está desactivado en `src/App.tsx`.

## Comprobaciones automáticas y servicios opcionales

Con cada cambio en main y los lunes, GitHub Actions comprueba los enlaces y la accesibilidad. Para repetirlo en local uso `npm run build`, `npx playwright install chromium`, `npm run audit:site` y `npm run check:links`. Reviso manualmente los enlaces que bloquean los accesos automatizados.

En Settings → Secrets and variables → Actions → Variables puedo configurar dos identificadores públicos y volver a ejecutar el despliegue. Ninguno requiere guardar contraseñas ni claves API.

- Para Search Console, añado la propiedad de prefijo de URL `https://rafaelosuna.dev/` y guardo solo el contenido de `content` de la etiqueta HTML en `GOOGLE_SITE_VERIFICATION`. Tras publicar, confirmo la verificación en Google y envío [el sitemap](https://rafaelosuna.dev/sitemap.xml).
- Para Cloudflare Web Analytics, guardo el token de instalación manual en `CF_ANALYTICS_TOKEN` y dejo desactivada la inserción automática. La medición solo se carga en el dominio público si el visitante la acepta en [Privacidad](https://rafaelosuna.dev/privacidad.html). Allí puede retirar su consentimiento.

## Verificación y límites

TypeScript y Vite completaron la compilación. Se verificaron HTTP 200 en la raíz y 404 en una ruta inexistente, tres idiomas, búsqueda, filtro, ventanas y menú móvil. Se reprodujo un bloqueo de puntero al restaurar.

**Próximo paso.** Revisar el solapamiento de la sección sobre mí con la ventana minimizada y repetir el recorrido con puntero y teclado tras el ajuste.

---

Rafael Osuna Ventura.
