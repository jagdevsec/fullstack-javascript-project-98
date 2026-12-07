# Juegos mentales

[![hexlet-check](https://github.com/jagdevsec/fullstack-javascript-project-98/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/jagdevsec/fullstack-javascript-project-98/actions)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=jagdevsec_fullstack-javascript-project-98&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=jagdevsec_fullstack-javascript-project-98)

Cinco juegos de cálculo mental para la terminal, hechos con Node.js. En cada juego hay que acertar tres preguntas seguidas para ganar; con un solo error, la partida termina y se muestra la respuesta correcta.

[![Partida de brain-even en la terminal](https://asciinema.org/a/j7PsZuNauIBpmKOd.svg)](https://asciinema.org/a/j7PsZuNauIBpmKOd)

## Juegos

| Juego | Comando | Objetivo | Grabación |
| --- | --- | --- | --- |
| Par | `brain-even` | Responder `yes` si el número es par y `no` si es impar. | [ver](https://asciinema.org/a/j7PsZuNauIBpmKOd) |
| Calculadora | `brain-calc` | Calcular el resultado de una expresión con `+`, `-` o `*`. | [ver](https://asciinema.org/a/cxOKADq9jcVl6es5) |
| MCD | `brain-gcd` | Encontrar el máximo común divisor de dos números. | [ver](https://asciinema.org/a/BDsGQfJlWnWQbEJ2) |
| Progresión | `brain-progression` | Encontrar el número que falta en una progresión aritmética. | [ver](https://asciinema.org/a/r1G8S8lL0pS3DWDq) |
| Primo | `brain-prime` | Responder `yes` si el número es primo y `no` si no lo es. | [ver](https://asciinema.org/a/qHThJ4nhA8srOOWG) |

El comando `brain-games` solo saluda y pregunta el nombre.

## Stack

- JavaScript (módulos ES) sobre Node.js
- [readline-sync](https://www.npmjs.com/package/readline-sync) para leer las respuestas
- ESLint y SonarCloud para la calidad del código

## Cómo está hecho

- **Un solo motor para todos los juegos.** `src/index.js` contiene el ciclo de la partida: saluda, hace tres preguntas, compara las respuestas y anuncia el resultado.
- **Cada juego es una función que genera una ronda.** Los archivos de `src/games/` solo aportan la descripción y una función que devuelve la pregunta y su respuesta correcta. Añadir un juego nuevo no requiere tocar el motor.
- **Ejecutables mínimos.** Cada archivo de `bin/` importa un juego y lo inicia.

```text
bin/          un ejecutable por comando
src/
  index.js    motor común de la partida
  cli.js      saludo y nombre del jugador
  utils.js    números aleatorios
  games/      even, calc, gcd, progression y prime
```

## Instalación

Requisitos: Node.js 20 o superior y npm 10 o superior.

```bash
git clone https://github.com/jagdevsec/fullstack-javascript-project-98.git
cd fullstack-javascript-project-98
npm ci
npm link
```

## Uso

Después de `npm link`, cada juego se inicia con su comando:

```bash
brain-even
```

También se pueden ejecutar sin instalarlos, con `make <comando>` (por ejemplo, `make brain-calc`).

```bash
make lint   # ESLint
```

---

<details>
<summary>Pruebas automáticas de Códica</summary>

Las pruebas se ejecutan en cada commit. El archivo `.github/workflows/hexlet-check.yml` es el responsable de ejecutarlas: no lo elimine ni lo renombre, y no cambie el nombre del repositorio.

</details>

## Acerca de Códica

Este repositorio es el primer proyecto del programa [Desarrollo Fullstack con JavaScript](https://app.codica.la/programs/fullstack-javascript) de [Códica](https://app.codica.la/), una escuela de programación con práctica, apoyo de mentores y proyectos reales.
