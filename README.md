# HIDRA

🎬 [Míralo cantar en YouTube](https://youtu.be/qhNs61gXD8Y)

Una garganta hecha de código que habla y canta. No usa grabaciones: simula las cuerdas vocales y el tubo de la garganta, y el sonido sale de ahí.

**Pruébala: https://rogerxdyt.github.io/hidra/**

![HIDRA cantando: el tubo es la forma real de la garganta que está sonando](captura.jpg)

## Qué hace

- **Hablar:** escribes un texto en español, catalán o inglés y lo dice, con 12 voces.
- **Cantar:** trae 16 canciones, con una sola voz o hasta cinco a la vez, y banda si quieres.
- **Tu canción:** escribes una letra, eliges estilo y ánimo, y le inventa una melodía.
- Guarda el audio en WAV.

## Usarla sin internet

Descarga `index.html` y ábrelo con doble clic.

## Visitas

La web cuenta cuántas veces se abre y se usa: pide un archivo de un byte de [esta página](https://github.com/RogerXDyt/hidra/releases/tag/contador) y GitHub suma uno. No envía nada de lo que escribes. La copia que descargas no cuenta nada.

## El código

Está en `fuente/`. Con `node fuente/construir.js` se juntan los archivos en una sola página.

## Créditos

Programada por Claude, la IA de Anthropic. Inspirada en [CHIMERA](https://www.chimera.audio), de Jameson Hodge, sin usar su código. La simulación usa el método que John Kelly y Carol Lochbaum publicaron en 1962 en los laboratorios Bell.
