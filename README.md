# Proyecto: Juegos mentales

[![hexlet-check](https://github.com/jagdevsec/fullstack-javascript-project-98/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/jagdevsec/fullstack-javascript-project-98/actions)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=jagdevsec_fullstack-javascript-project-98&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=jagdevsec_fullstack-javascript-project-98)

Sumérgete en el complejo ecosistema de JavaScript, aprende a configurar tu entorno de trabajo. Hazte amigo del linter (analizador de calidad de código) y del administrador de dependencias npm. Comprende las diferencias entre git y GitHub, trabaja con repositorios externos. Obtén experiencia en la construcción de la arquitectura de una aplicación completa y en la escritura de código limpio.

Proyecto de aprendizaje de Códica: https://app.codica.la/programs/fullstack-javascript
Así debería funcionar: https://asciinema.org/a/l40Lrk3midkLmNEOmgZErGnY7

## Descripción

Brain Games es un conjunto de cinco juegos mentales para la terminal. En cada juego hay que responder correctamente a tres preguntas seguidas para ganar; con un solo error, la partida termina.

| Juego | Comando | Objetivo |
|---|---|---|
| Par | `brain-even` | Responder `yes` si el número es par y `no` si es impar. |
| Calculadora | `brain-calc` | Calcular el resultado de una expresión con `+`, `-` o `*`. |
| MCD | `brain-gcd` | Encontrar el máximo común divisor de dos números. |
| Progresión | `brain-progression` | Encontrar el número que falta en una progresión aritmética. |
| Primo | `brain-prime` | Responder `yes` si el número es primo y `no` si no lo es. |

## Requisitos mínimos

- Node.js 20 o superior
- npm 10 o superior

## Stack

- JavaScript

## Instalación

```bash
git clone https://github.com/jagdevsec/fullstack-javascript-project-98.git
cd fullstack-javascript-project-98
npm ci
npm link
```

## Uso

Después de `npm link`, ejecuta cualquiera de los comandos (o `make <comando>` sin instalar, por ejemplo `make brain-even`):

- `brain-games`
- `brain-even`
- `brain-calc`
- `brain-gcd`
- `brain-progression`
- `brain-prime`

Grabación de instalación, partida ganada y partida perdida (`brain-even`):
[https://asciinema.org/a/j7PsZuNauIBpmKOd](https://asciinema.org/a/j7PsZuNauIBpmKOd)

Grabación de `brain-calc` (inicio, victoria y derrota):
[https://asciinema.org/a/cxOKADq9jcVl6es5](https://asciinema.org/a/cxOKADq9jcVl6es5)

Grabación de `brain-gcd` (inicio, caso correcto y caso incorrecto):
[https://asciinema.org/a/BDsGQfJlWnWQbEJ2](https://asciinema.org/a/BDsGQfJlWnWQbEJ2)

Grabación de `brain-progression` (partida con respuestas correctas y partida con error):
[https://asciinema.org/a/r1G8S8lL0pS3DWDq](https://asciinema.org/a/r1G8S8lL0pS3DWDq)

Grabación de `brain-prime` (partida con respuestas correctas y partida con error):
[https://asciinema.org/a/qHThJ4nhA8srOOWG](https://asciinema.org/a/qHThJ4nhA8srOOWG)

---

<details>
<summary>Pruebas automáticas de Códica</summary>

Las pruebas se ejecutan en cada commit. El archivo `.github/workflows/hexlet-check.yml` es el responsable de ejecutarlas: no lo elimine ni lo renombre, y no cambie el nombre del repositorio.

</details>

## Acerca de Códica

[Códica](https://app.codica.la/) es una escuela de programación: programas de aprendizaje propios con práctica, apoyo de mentores y proyectos reales que quedan en su currículum. Este repositorio es uno de esos proyectos.
