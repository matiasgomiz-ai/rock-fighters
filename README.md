# Rock Fighters — Battle of Legends

Prototipo independiente de lucha arcade 2D inspirado en la historia del rock. Proyecto experimental y no oficial.

## Estado
- Versión 0.1: prototipo local Canvas 2D, Ozzy y Angus, dos escenarios, combate local y contra CPU.
- Este repositorio se inicia con la hoja de ruta. El código y los gráficos de 0.1 todavía no están incorporados.

## Próxima versión (0.2)
- Evaluar migración a Phaser 4 con una versión fijada.
- Crear ciclos de caminar de 8–10 fotogramas, guardia de 6–8, saltos y ataques con anticipación, impacto y recuperación.
- Conservar la lógica de combate separada del renderizado, con cajas de impacto y daño independientes.
- Probar dos luchadores antes de ampliar el plantel.
- Mantener una resolución lógica fija y escalado pixel art sin suavizado.

## Estructura prevista
- `index.html`: entrada del juego.
- `src/`: escenas, luchadores, lógica de combate y controles.
- `assets/`: sprites, escenarios y audio original.
- `README.md`: documentación y estado.

## Alcance futuro
Modo arcade, escenarios inspirados en conciertos históricos, Highway to Hell y un santuario final de leyendas del rock. No incluye música comercial sin licencia. Revisar derechos de imagen y marcas antes de distribuir o monetizar públicamente.

## Progreso 0.3 — Combat Lab

La versión local 0.3 incorpora ocho nuevas poses por luchador, preparación/impacto/recuperación de ataques, barrida, golpes aéreos, bloqueo bajo, derribo y recuperación, partículas ambientales y Gamepad API. Se mantiene Canvas 2D; Phaser aún no está integrado. Verificación en Chromium: golpe normal, barrida y recuperación, patada aérea, bloqueo bajo y joystick simulado, sin errores JavaScript. Hardware de mando y móviles pendientes de prueba física.

El HTML autónomo y el ZIP completo se entregaron en el chat; no están todavía subidos a este repositorio. El repositorio sigue siendo documentación y módulo auxiliar, no una versión publicada del juego.

## 0.4 — Special Moves
Versión local: golpes fuertes, uppercut, barridas, proyectil con comando direccional (25%), embestida (35%), súper (100%), cancelaciones de golpes ligeros y gatillos del mando.

## 0.5 — Let's Rock!
Versión local: identidad gráfica arcade metal, inicio LET’S ROCK! y KO animados, pausa con lista de técnicas (P/Start), anillos de impacto, aura y estela de proyectiles, CPU con retardo de reacción y técnicas especiales. Conserva sprites y controles 0.4. Pruebas Chromium de regresión y presentación aprobadas, sin errores JS observados. Mando físico, balance, audio completo, migración a Phaser y animaciones exclusivas pendientes. El HTML y ZIP completos se entregaron por el chat; este repositorio aún contiene documentación y un módulo auxiliar, no el juego desplegable.

## 0.6 — The Beast Awakens
Versión local jugable: Bruce Dickinson, escenario gótico con Eddie, selección de rival independiente y persistente, atributos y tiempos diferenciados por luchador, Sonic Scream / Trooper Charge / Eddie Rising, nombres de técnicas dinámicos y pose de victoria de Bruce. Pruebas Chromium de regresión y del nuevo luchador aprobadas; gatillos simulados, mando físico pendiente para 0.6. Bruce repite algunas poses de caminata y su caída es provisional. Canvas 2D, audio completo pendiente. El código y los gráficos completos siguen en el ZIP entregado en el chat; este repositorio no es todavía una publicación jugable.
