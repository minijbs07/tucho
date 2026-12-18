# La Tucho · Corbán, Santander

[Web del restaurante](https://javib.es/tucho/)

## Desarrollo

Con Node 20.9 o posterior, ejecuta `npm ci` y `npm run dev`. Abre [localhost:3000/tucho/](http://localhost:3000/tucho/). Antes de publicar, ejecuta `npm run lint` y `npm run build`. GitHub Actions publica la exportación estática de Next.js en GitHub Pages al subir cambios a main.

## Contenido

- La carta y la bodega se mantienen en `src/lib/data.ts`. Las traducciones para ES, EN, FR y DE están en `src/lib/i18n.ts` y `src/lib/house.ts`.
- El calendario lee la disponibilidad de Firestore. El equipo la actualiza desde `/admin/`. Las reservas se confirman por teléfono.
- Las rabas se animan con Web Animations y ViewTimeline, o con requestAnimationFrame si el navegador no admite esa línea de tiempo. Las zamburiñas usan GSAP ScrollTrigger. Con movimiento reducido o poca altura de pantalla se muestra la composición estática. La galería y las categorías de comida usan fotografías originales del repositorio. Los ingredientes animados y los ambientes de bodega son imágenes generadas, sin etiquetas de marcas ni atribución de viñedos.
- Cada plato de la carta tiene una imagen orientativa en `public/images/dishes/<id>.webp`. Las fichas se abren con un toque y admiten gestos, flechas y Escape. Cuatro imágenes se han recreado a partir del [Instagram de La Tucho](https://www.instagram.com/latuchosantander/) (rabas, zamburiñas, rodaballo y nécoras) y la chuleta parte de la fotografía del restaurante. Las restantes se generaron a partir del nombre y tipo de plato.
- La bodega carga Three.js al acercarse a la sección. La copa se modela por revolución y el vino tiene una superficie dinámica. Sin WebGL 2 se muestra una imagen por tipo de vino.
- Historia de la casa contrastada con [Traveler](https://www.traveler.es/gastronomia/articulos/las-mejores-barras-y-restaurantes-de-santander-donde-comer-tapas/12740) y [Geradvisor](https://geradvisor.com/la-tucho).
- DM Sans y Source Serif 4 se sirven localmente. Las licencias se incluyen en `src/app/fonts`.
