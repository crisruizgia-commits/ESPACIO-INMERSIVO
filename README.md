# Espacio Inmersivo — InclusIA Experience

Landing comercial (demo) de InclusIA Experience para museos, galerías y espacios culturales.

Proyecto React + TypeScript + TanStack Start (SSR) + Vite + Tailwind CSS + shadcn/ui, exportado desde el editor Vibe de Auryia el 17/12/2026.

## Requisitos

- Node.js 18+ (LTS recomendado)
- npm o bun

## Desarrollo local

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build
```

## Scripts disponibles

- `npm run dev` - servidor de desarrollo (Vite)
- `npm run build` - build de producción
- `npm run build:dev` - build en modo development
- `npm run preview` - previsualizar el build de producción
- `npm run lint` - ESLint
- `npm run format` - Prettier

## Notas técnicas

- Este proyecto usa TanStack Start (renderizado en servidor), no es un SPA estático puro.
- El build usa Nitro; en Vercel detecta el entorno automáticamente y despliega como funciones serverless.

## Lockfile

Este repositorio usa `bun.lock`. No se trackea `package-lock.json`.
