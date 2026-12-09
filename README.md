# Portfolio de fotografía

Web estática: no necesita instalar nada. Todo el contenido está en **`js/data.js`**.

## Cómo verla
Abre `index.html` en el navegador, o desde esta carpeta lanza:

```
python -m http.server 5500
```

y entra en http://localhost:5500

## Cambiar el contenido (`js/data.js`)
- **Nombre, bio, trayectoria y contacto**: edita los textos.
- **Proyectos**: cada uno tiene `titulo`, `año`, `tipo` (`"personal"` o `"encargo"`), `texto`, `ficha` y `fotos`.
- **Fotos reales**: guárdalas en `fotos/` (por ejemplo `fotos/mareas/01.jpg`) y cambia
  `prueba("mb1", 1600, 1067)` por `foto("fotos/mareas/01.jpg", 1600, 1067)`.
  Los números son el ancho y el alto de la foto. Exporta a unos 2000–2500 px del lado largo, en JPG de buena calidad.
- **Inicio**: `portada` elige qué fotos van saliendo, una a una.

## Cómo se aplicaron las referencias
| Referencia | En la web |
|---|---|
| Inicio limpio (Villacisla, Guerra) | Solo el nombre, tres enlaces y una foto que va cambiando. Nada más. |
| Título y año al pasar el cursor (Goymil) | En la cuadrícula de Trabajo. En el móvil se muestran debajo de cada foto. |
| Fotos a pantalla completa con avance lateral (Rodríguez, Guerra) | Cada proyecto se recorre hacia los lados con la rueda del ratón, las flechas del teclado, deslizando el dedo o haciendo clic en la foto. |
| Texto e imagen en cada apartado (Juan Soto, Acín) | Cada proyecto empieza con un bloque de texto y ficha técnica, y después vienen las fotos. |
| Obra artística y laboral (De Castro) | Filtro Personal / Encargos. |
| Trayectoria en listado (Celma, Guerra) | En «Sobre mí»: año y línea, con poco texto. |
| Transición entre apartados (Carles-Tolra) | Un fundido suave, sin copiar la suya. |
| Tipografía fina y elegante (Diego, Rodríguez) | Jost Light. |
| **Evitado**: horror vacui, ruido, mucho texto, emojis, tamaños distintos | Un único tamaño de letra en toda la web, sin portada gigante ni adornos. |
