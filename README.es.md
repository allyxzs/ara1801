<p align="center"><img src="assets/demo.gif" alt="ARA 1801 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1801 logo" width="120"></p>

# ARA 1801 — Tablero de Salidas de la Parada de Autobús

**Un tablero de salidas estilo split-flap desde primer/último autobús e intervalos — próximos autobuses, huecos y amplitud del servicio, sin conexión.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1801/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1801 construye el tablero de salidas de una parada desde el primer autobús, el último y el intervalo de cada línea (más salidas extra opcionales): lista los próximos tres autobuses por línea con minutos de espera, cuenta las salidas del día, mide la amplitud del servicio y marca huecos irregulares donde el intervalo se rompe.

- Tablero split-flap con filas que giran por línea
- Próximas 3 salidas + minutos de espera desde cualquier hora
- Primer/último autobús, amplitud del servicio y salidas del día
- Detección de huecos irregulares cuando los extras rompen el intervalo
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 1801](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1801 demo
./bin/ara1801 board exemplo/partidas.json
./bin/ara1801 grafico assets/grafico.svg
./bin/ara1801 serve   # http://127.0.0.1:18010
make check
```

## Demo determinista

```text
ARA 1801 — Bus Stop Departure Board (demo, 2026-12-18)
reference time 07:42 · 5 lines · 354 departures/day
204  Universidade    next 07:45 (in 3 min) · 08:00 (in 18 min) · 08:15 (in 33 min) · first 05:45 last 23:15 every 15 min · 71 departures · span 17.5h · running
310  Rodoviária      next 07:48 (in 6 min) · 08:00 (in 18 min) · 08:12 (in 30 min) · first 06:00 last 22:24 every 12 min · 84 departures · span 16.4h · running · 2 irregular gaps (max 12 min)
101  Centro          next 07:50 (in 8 min) · 08:00 (in 18 min) · 08:10 (in 28 min) · first 05:30 last 23:40 every 10 min · 110 departures · span 18.2h · running
412  Bairro Alto     next 08:00 (in 18 min) · 08:20 (in 38 min) · 08:40 (in 58 min) · first 05:20 last 23:40 every 20 min · 56 departures · span 18.3h · running
518  Campus          next 08:10 (in 28 min) · 08:40 (in 58 min) · 09:10 (in 88 min) · first 06:10 last 22:10 every 30 min · 33 departures · span 16h · running
```

## Entrada de ejemplo

[`exemplo/partidas.json`](exemplo/partidas.json) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1801","porta":18010}` — verificación de salud |
| GET | `/api/demo` | resumen de la demo determinista |
| POST | `/api/board` | análisis principal (cuerpo JSON) |

## Pruebas

```bash
make check
```

## Privacidad

Local-first: el servidor escucha solo en `127.0.0.1:18010`, sin red externa, sin CDN, sin telemetría. Tus datos nunca salen de tu máquina.

## Límites honestos

Límites honestos: planificador local sobre horarios que tú aportas. No tiene posiciones en tiempo real y no sustituye el horario oficial del operador; los autobuses pueden adelantarse o retrasarse.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).
