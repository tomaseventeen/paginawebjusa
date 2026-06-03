# JUSA TOPOGRAFÍA — Sitio Web Corporativo

Página web corporativa profesional para **JUSA TOPOGRAFÍA**, empresa de servicios topográficos, GNSS, fotogrametría y LiDAR.

## Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion**
- **React Hook Form** + **Zod**
- **Lucide Icons**

## Inicio rápido

```bash
cd jusa-topografia
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando        | Descripción              |
|----------------|--------------------------|
| `npm run dev`  | Servidor de desarrollo   |
| `npm run build`| Build de producción      |
| `npm run start`| Servidor de producción   |
| `npm run lint` | ESLint                   |

## Configuración

1. Copia `.env.example` a `.env.local`
2. Ajusta `NEXT_PUBLIC_SITE_URL` con tu dominio
3. Edita contacto y redes en `src/lib/constants.ts`
4. Ajusta tarifas del cotizador en `src/lib/quoter.ts` (`QUOTER_CONFIG`)

## Estructura

```
src/
├── app/              # Rutas y layout
├── components/
│   ├── animations/   # Fondo animado del hero
│   ├── layout/       # Header, Footer
│   ├── providers/    # Dark mode
│   ├── sections/     # Secciones de la página
│   └── ui/           # Componentes reutilizables
├── hooks/
└── lib/              # Constantes, cotizador, utilidades
```

## Secciones

- Hero animado
- Sobre nosotros + estadísticas
- Servicios (4 tecnologías)
- Entregables
- Galería de proyectos con filtro
- Proceso de trabajo (timeline)
- Cotizador inteligente
- FAQ
- Contacto + mapa
- Dark mode
- SEO (metadata, OG, sitemap, JSON-LD)

## Despliegue

Compatible con **Vercel**, **Netlify** o cualquier hosting Node.js:

```bash
npm run build
npm run start
```

## Licencia

Proyecto privado — © JUSA TOPOGRAFÍA
