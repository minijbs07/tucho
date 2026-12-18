# La Tucho · Corbán, Santander

[Web del restaurante](https://javib.es/tucho/)

## Desarrollo

Con Node 20.9 o posterior, ejecuta `npm ci` y `npm run dev`. Abre [localhost:3000/tucho/](http://localhost:3000/tucho/). Antes de publicar, ejecuta `npm run lint` y `npm run build`. GitHub Actions publica la exportación estática de Next.js en GitHub Pages al subir cambios a main.

## Contenido

- La carta y la bodega se mantienen en `src/lib/data.ts`. Las traducciones para ES, EN, FR y DE están en `src/lib/i18n.ts` y `src/lib/house.ts`.
- El calendario lee la disponibilidad de Firestore. El equipo la actualiza desde `/admin/`. Las reservas se confirman por teléfono.
- La portada usa GSAP ScrollTrigger y ocho capas WebP generadas para ilustrar el montaje de las rabas. Con movimiento reducido o poca altura de pantalla se muestra la composición estática. La galería y la carta usan las fotografías originales del repositorio.
- Historia de la casa contrastada con [Traveler](https://www.traveler.es/gastronomia/articulos/las-mejores-barras-y-restaurantes-de-santander-donde-comer-tapas/12740) y [Geradvisor](https://geradvisor.com/la-tucho).
- DM Sans y Source Serif 4 se sirven localmente. Las licencias se incluyen en `src/app/fonts`.
