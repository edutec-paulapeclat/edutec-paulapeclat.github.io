# Robótica com micro:bit

Atividades interativas de robótica com micro:bit e Microsoft MakeCode para crianças, criadas por **EdTech Paula Peclat** (Profe Paula).

Cada atividade é uma página HTML independente, sem servidor e sem login. Em cada uma, a criança entende o sistema, conhece as formas do fluxograma, desenha o fluxograma na tela e monta o programa bloco a bloco. O progresso (estrelas) fica salvo no navegador de quem usa.

## Atividades

| # | Atividade | Conceitos |
|---|-----------|-----------|
| 1 | [Alarme de Emergência](atividades/01-alarme-de-emergencia/) | acelerômetro, variável booleana, sempre, se … então, LEDs, som |
| 2 | [Rastreador Solar](atividades/02-rastreador-solar/) | sensor de luz, servomotor, pinos P0 P1 P2, comparação, senão se, LEDs |

A página inicial (`index.html`) mostra as atividades com o progresso de cada uma.

## Como adicionar uma atividade

1. Crie a pasta `atividades/NN-nome-da-atividade/` com um `index.html`.
2. Use uma chave própria de `localStorage` (ex.: `robotica-nome-v1`).
3. Acrescente a atividade no fim da lista em `atividades.js`.
4. Atualize a tabela acima.

## Como abrir

- **No computador:** baixe o repositório e abra `index.html` no navegador.
- **Online:** https://edutec-paulapeclat.github.io/robotica-microbit/

## Privacidade

As páginas não enviam nenhum dado para fora. O nome digitado e o progresso ficam só no navegador de quem usa.

---
© EdTech Paula Peclat · Educação Tecnológica
