# Galactic Dodge — MF

Juego Web de esquivar asteroides con orbes, escudos, niveles, pausa y sonido. Código limpio, modular y con principios SOLID.

## Ejecutar
Abre `index.html` en un navegador moderno. No requiere build ni servidor.

## Controles
- ← → o A D para moverse.  
- Enter para iniciar.  
- P para pausar y reanudar.  
- Móvil: botones táctiles izquierda y derecha.

## Estructura
- `index.html` interfaz y canvas.  
- `styles.css` estilos mínimos adicionales a Tailwind.  
- `src/main.js` arranque y wiring.  
- `src/modules/*` lógica del juego por módulos:  
  - `Game.js` orquesta estados, dificultad, colisiones y render.  
  - `Player.js` movimiento, boost y escudo consumible.  
  - `asteroids.js` spawner y actualización de asteroides.  
  - `orbs.js` spawner de orbes.  
  - `shields.js` spawner de escudos.  
  - `input.js` teclado y métodos para táctil.  
  - `storage.js` abstracción para récord con localStorage.  
  - `sound.js` tonos con WebAudio API.

## SOLID
- **S**: módulos con una sola responsabilidad.  
- **O**: abierto a extensión con nuevos pickups u obstáculos.  
- **L**: sustitución segura al usar contratos simples.  
- **I**: interfaces pequeñas por módulo.  
- **D**: `Game` recibe dependencias por constructor o setters.

## Licencia
MIT


## Entradas
- `index.html` (standalone, funciona con doble clic).
- `index-modular.html` (ES Modules; sirve idealmente con un servidor estático).
