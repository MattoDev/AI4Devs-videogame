# prompts.md

Carpeta: `galactic-dodge-MF`

## Prompts de diseño y arquitectura

1) Diseño base del juego  
Crea un juego HTML5 Canvas de esquivar obstáculos con módulos ES6 que aplique SOLID. Separa responsabilidades en `Game`, `Player`, `AsteroidField`, `OrbsField`, `Input`, `Storage`. Usa Tailwind por CDN para UI ligera y una `styles.css` mínima.

2) Dificultad progresiva y scoring  
Implementa dificultad que aumente con el tiempo, puntuación por supervivencia y pickup de orbes con +25 y mini boost.

3) Persistencia desacoplada  
Inyecta una abstracción de almacenamiento para el récord con una clase `BrowserStorageBestScore` y haz que `Game` dependa de la abstracción.

4) Estados y pausa  
Agrega estados: menú, jugando, pausa y fin de juego. Tecla P para pausar y reanudar. Enter para iniciar.

5) Accesibilidad y controles móviles  
Añade `aria-live` en el bloque de estado, controles táctiles con botones fijos en móvil, y mantén teclado para escritorio.

6) Sonido no intrusivo  
Crea una clase `Sound` con WebAudio API que emita tonos simples. Añade toggle Sonido en UI para habilitar o deshabilitar.

7) Power-up escudo  
Integra un pickup de escudo que absorba un golpe y muéstralo gráficamente alrededor del jugador. Limita a 2 cargas.

8) Niveles por tiempo  
Sube de nivel cada 20 segundos. Emite un sonido corto al subir de nivel y muestra el nivel en pantalla.

9) Performance y estabilidad  
Usa `dt = min(0.033, ...)` para limitar saltos de tiempo grandes y estabilizar la simulación si se pausa la pestaña.

10) Documentación para PR  
Redacta README conciso con ejecutar, controles y estructura. Resume el enfoque SOLID y detalla la carpeta para el repositorio AI4Devs.

## Prompts de pruebas manuales

- Verifica arranque con Enter y botón Iniciar.  
- Pausa con P y reanuda.  
- Colisión sin escudo termina el juego.  
- Colisión con escudo consume 1 carga y continúa.  
- Orbes suman +25 y activan boost corto.  
- Récord persiste entre sesiones y se puede reiniciar.  
- Controles táctiles mantienen movimiento mientras se mantiene pulsado.  
- Sonido se puede habilitar o deshabilitar.  
- Cambio de nivel cada 20 segundos con audio de confirmación.

## Notas
- No requiere bundler ni servidor. Abrir `index.html`.  
- Tailwind se carga por CDN.  
- Código modular y extensible.  
