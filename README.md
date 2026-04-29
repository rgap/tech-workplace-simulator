# GatherTown Clone - Phaser 4

He configurado un entorno completo y moderno para tu juego utilizando **Phaser 4, Vite y TypeScript**, aplicando las mejores prácticas de desarrollo de videojuegos en web.

## Arquitectura del Proyecto

- **`src/main.ts`**: Punto de entrada de la aplicación Vite que inicializa el juego.
- **`src/game/Game.ts`**: Configuración central de Phaser (resolución, físicas, renderizado pixel art).
- **`src/game/scenes/BootScene.ts`**: Escena de precarga. Para mantener el prototipo independiente de imágenes externas, esta escena **genera las texturas proceduralmente** (jugador, piso, paredes, escritorios) mediante la API de gráficos de Phaser, además de incluir una barra de progreso de carga.
- **`src/game/scenes/MainScene.ts`**: La escena principal del juego. Genera un mapa (estilo oficina), gestiona los grupos estáticos (paredes, mesas) y configura las colisiones.
- **`src/game/entities/Player.ts`**: Encapsulación de la lógica del jugador. Extiende `Phaser.Physics.Arcade.Sprite` e incluye su propia lógica de movimiento por teclado (movimiento en 8 direcciones con velocidad normalizada).

## Características Implementadas

1. **Movimiento Top-Down**: Movimiento suave con normalización de velocidad en las diagonales (para evitar que el jugador se mueva más rápido al pulsar dos teclas a la vez).
2. **Sistema de Colisiones**: Hitboxes ajustadas. Las paredes bloquean el paso, y el jugador tiene la "caja de colisión" en los pies para dar un efecto de profundidad.
3. **Sistema de Interacción**: Al acercarte a las mesas (desks), el juego detecta la proximidad (overlap de hitboxes extendidos) y muestra una interfaz UI flotante que dice `Press X to interact`, simulando cómo funciona Gather.
4. **Cámara**: Seguimiento automático al jugador con un ligero retraso de interpolación (`lerp`) y un nivel de zoom adecuado para el estilo retro/pixel.
5. **Estética y Rendimiento**: Configurado con `pixelArt: true` para mantener los bordes definidos. Se incluye un `style.css` básico que centra el canvas con un diseño limpio.

## Instrucciones para probarlo

Dado que tienes el comando `npm run dev` ejecutándose desde antes de que configuráramos los paquetes, es muy probable que debas **reiniciarlo**.
Simplemente cancela tu terminal actual (o cierra y abre una nueva) e inicia el entorno de desarrollo con:

```bash
npm run dev
```

Esto abrirá el juego en modo desarrollo en `localhost`. Utiliza las **Flechas del teclado** para moverte y la tecla **X** para interactuar con las mesas color café.
