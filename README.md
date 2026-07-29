# Forma Studio Landing Page Template

Plantilla demostrativa de una landing page editorial para estudios creativos, interiorismo, arquitectura o mobiliario. El repositorio conserva la arquitectura, las animaciones y las interacciones del proyecto técnico, pero no incluye marcas, fotografías, datos de contacto ni contenido perteneciente a una empresa real.

Todo el contenido comercial visible utiliza una identidad ficticia y textos de relleno. Las imágenes son composiciones SVG abstractas creadas específicamente para esta demostración.

## Características

- Next.js con App Router y TypeScript.
- Diseño responsive desde 320 px hasta escritorio amplio.
- Hero visual con ventana de enfoque animada.
- Navegación lateral accesible y desplazamiento suave cancelable.
- Galería con modal, cierre por teclado y restauración de foco.
- Secciones animadas al entrar en el viewport.
- Acordeón de preguntas frecuentes con atributos ARIA.
- Formulario de demostración sin backend ni conexiones externas.
- Metadata, Open Graph, Twitter Card, sitemap y robots configurables.
- Pruebas end-to-end con Playwright.
- Flujo de integración continua con GitHub Actions.

## Tecnologías

- Next.js 16
- React 19
- TypeScript
- Motion
- Tailwind CSS mediante PostCSS
- Playwright
- ESLint

## Inicio rápido

Requisitos:

- Node.js 24 o una versión compatible indicada en `package.json`.
- npm.

Instala las dependencias y ejecuta el entorno local:

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Variables de entorno

Crea un archivo `.env.local` únicamente si necesitas definir la URL pública:

```env
NEXT_PUBLIC_SITE_URL=https://example.com
```

Sin esta variable, el proyecto utiliza `http://localhost:3000`.

## Comandos

```bash
npm run dev
npm run lint
npm run typecheck
npm run typecheck:compat
npm run build
npm run start
npm run test:e2e
npm run test:e2e:ui
```

Para instalar Chromium antes de ejecutar Playwright por primera vez:

```bash
npx playwright install chromium
```

## Estructura

```text
app/
  globals.css            Sistema visual y responsive
  layout.tsx             Fuentes, metadata y layout raíz
  opengraph-image.tsx    Imagen social generada
  page.tsx               Composición principal
components/
  contact-form.tsx       Formulario local de demostración
  faq-accordion.tsx      Acordeón accesible
  focus-hero.tsx         Hero animado
  inspiration-gallery.tsx Galería y modal
  motion-provider.tsx    Configuración global de Motion
  process-steps.tsx      Secuencia animada
  reveal.tsx             Apariciones al hacer scroll
  scroll-link.tsx        Navegación suave cancelable
  site-menu.tsx          Menú principal
data/
  faq.ts                 Contenido de preguntas frecuentes
public/
  brand/                 Identidad ficticia en SVG
  visuals/               Composiciones abstractas en SVG
tests/e2e/
  landing.spec.ts        Pruebas de interacción y responsive
```

## Personalización

### Identidad

Reemplaza los archivos de `public/brand/` y actualiza sus dimensiones en `app/page.tsx` si cambia la proporción del logotipo.

### Imágenes

Sustituye los SVG de `public/visuals/` por recursos propios. Conserva los nombres actuales o actualiza las rutas en:

- `app/page.tsx`
- `components/focus-hero.tsx`
- `components/inspiration-gallery.tsx`

Usa recursos optimizados y revisa el atributo `sizes` de cada componente `Image` para que corresponda con el ancho real en pantalla.

### Contenido

El contenido Lorem Ipsum se encuentra principalmente en:

- `app/page.tsx`
- `components/contact-form.tsx`
- `components/inspiration-gallery.tsx`
- `components/process-steps.tsx`
- `data/faq.ts`

### Colores y tipografía

Los tokens visuales están al comienzo de `app/globals.css`. Las fuentes se configuran con `next/font` en `app/layout.tsx`.

### Formulario

El formulario solo demuestra validación del navegador y estado de envío local. No transmite ni almacena datos. Conecta `handleSubmit` en `components/contact-form.tsx` a tu propio backend o proveedor antes de utilizarlo en producción.

## Accesibilidad

La plantilla incluye navegación por teclado, foco visible, cierre de modales con Escape, restauración del foco, estados ARIA y soporte para `prefers-reduced-motion`. Cualquier cambio de contenido o estructura debe volver a verificarse con teclado y lector de pantalla.

## Datos y privacidad

Este repositorio no contiene:

- Datos de contacto reales.
- Números telefónicos o enlaces de mensajería.
- Logotipos de clientes.
- Fotografías comerciales o de proyectos reales.
- Credenciales o secretos.
- Analytics o servicios de seguimiento.

## Despliegue

La aplicación puede desplegarse en cualquier plataforma compatible con Next.js. Define `NEXT_PUBLIC_SITE_URL` con el dominio final para generar correctamente metadata, sitemap y robots.

## Licencia

Este proyecto se distribuye bajo la licencia MIT. Puedes usarlo, modificarlo y distribuirlo, siempre que conserves el aviso de copyright y la licencia. Consulta el archivo [`LICENSE`](LICENSE) para conocer los términos completos.
