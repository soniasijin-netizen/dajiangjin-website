# Da Jiang Jin · web

Web estática del restaurante Da Jiang Jin (大江進), Rambla de Can Mora 10, Sant Cugat del Vallès.

- `index.html`: página única (ES / CA / EN, el idioma se cambia en el menú o con `?lang=ca`, `?lang=en`).
- `js/data.js`: carta y menús (platos, precios, nombres en los 3 idiomas). Para cambiar un precio, edita este archivo.
- `js/app.js`: carrusel, filtros de la carta, idiomas y ventana de plato.
- `img/platos/`: fotos recortadas de los platos (`<número>.webp`).

No necesita compilación: en Vercel, importa el repositorio con el preset **Other** y sin comando de build.
