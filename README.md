# Mi Lindo Guadalajara

Menú digital de la menudería **Mi Lindo Guadalajara** (menudería y antojitos mexicanos). Pensado para celular y para abrirse desde un código QR.

## Stack

Mismo stack que AstroCarlZ: Astro, TypeScript (strict), Tailwind CSS 4, sitemap, Vercel Analytics y deploy en Vercel.

## Empezar

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # build de producción en dist/
```

## Dónde cambiar cosas

- `src/data/negocio.ts`: teléfono, horario y la lista de platillos con sus precios.
- `src/assets/platillos/`: fotos de los platillos.
- `src/styles/global.css`: colores y fuentes.
- `astro.config.mjs`: `site` ya apunta a https://milindoguadalajara.vercel.app.
