<p align="center"><img src="assets/demo.gif" alt="ARA 1801 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1801 logo" width="120"></p>

# ARA 1801 — Quadro de Partidas do Ponto de Ônibus

**Um quadro de partidas estilo split-flap a partir de primeiro/último ônibus e intervalos — próximos ônibus, falhas e amplitude do serviço, offline.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1801/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1801 monta o quadro de partidas de um ponto a partir do primeiro ônibus, último ônibus e intervalo de cada linha (mais partidas extras opcionais): lista os próximos três ônibus por linha com minutos de espera, conta as partidas do dia, mede a amplitude do serviço e sinaliza falhas irregulares onde o intervalo quebra.

- Quadro split-flap com linhas que viram por linha
- Próximas 3 partidas + minutos de espera a partir de qualquer horário
- Primeiro/último ônibus, amplitude do serviço e partidas do dia
- Detecção de falhas irregulares quando extras quebram o intervalo
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo offline determinística, gráfico SVG do próprio código

## Interface

![ARA 1801](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1801 demo
./bin/ara1801 board exemplo/partidas.json
./bin/ara1801 grafico assets/grafico.svg
./bin/ara1801 serve   # http://127.0.0.1:18010
make check
```

## Demo determinística

```text
ARA 1801 — Bus Stop Departure Board (demo, 2026-12-18)
reference time 07:42 · 5 lines · 354 departures/day
204  Universidade    next 07:45 (in 3 min) · 08:00 (in 18 min) · 08:15 (in 33 min) · first 05:45 last 23:15 every 15 min · 71 departures · span 17.5h · running
310  Rodoviária      next 07:48 (in 6 min) · 08:00 (in 18 min) · 08:12 (in 30 min) · first 06:00 last 22:24 every 12 min · 84 departures · span 16.4h · running · 2 irregular gaps (max 12 min)
101  Centro          next 07:50 (in 8 min) · 08:00 (in 18 min) · 08:10 (in 28 min) · first 05:30 last 23:40 every 10 min · 110 departures · span 18.2h · running
412  Bairro Alto     next 08:00 (in 18 min) · 08:20 (in 38 min) · 08:40 (in 58 min) · first 05:20 last 23:40 every 20 min · 56 departures · span 18.3h · running
518  Campus          next 08:10 (in 28 min) · 08:40 (in 58 min) · 09:10 (in 88 min) · first 06:10 last 22:10 every 30 min · 33 departures · span 16h · running
```

## Entrada de exemplo

[`exemplo/partidas.json`](exemplo/partidas.json) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1801","porta":18010}` — verificação de saúde |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/board` | análise principal (corpo JSON) |

## Testes

```bash
make check
```

## Privacidade

Local-first: o servidor escuta só em `127.0.0.1:18010`, sem rede externa, sem CDN, sem telemetria. Seus dados nunca saem da sua máquina.

## Limites honestos

Limites honestos: planejador local sobre horários que você fornece. Não tem posição dos veículos em tempo real e não substitui a tabela oficial da operadora; ônibus podem adiantar ou atrasar.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
