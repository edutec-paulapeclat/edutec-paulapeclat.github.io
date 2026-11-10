# Trilha de Missões de Lógica

Missões interativas de lógica de programação com Python para crianças, criadas por **EdTech Paula Peclat** (Profe Paula).

Cada missão é uma página HTML independente, sem servidor e sem login. O progresso (estrelas e tentativas) fica salvo no navegador de quem joga.

## Sequência

| # | Missão | Modo | Conceitos |
|---|--------|------|-----------|
| 1 | [Laboratório da Lógica](missoes/01-laboratorio-da-logica/) | Com a professora | variáveis, if/elif/else, and/or/not, for e while, indentação, bugs |
| 2 | [Missão Solo Python](missoes/02-missao-solo-python/) | Sozinha | `>=`, `!=`, for em texto, range com passo, `%`, mensagens de erro |

A página inicial (`index.html`) mostra a trilha com o progresso de cada missão.

## Como adicionar uma missão

1. Crie a pasta `missoes/NN-nome-da-missao/` com um `index.html`.
2. Use uma chave própria de `localStorage` na missão (ex.: `nome-da-missao-v1`).
3. Acrescente a missão no fim da lista em `missoes.js`.
4. Atualize a tabela acima.

## Como abrir

- **No computador:** baixe o repositório e abra `index.html` no navegador.
- **Online:** https://edutec-paulapeclat.github.io/missoes-logica/

## Privacidade

As páginas não enviam nenhum dado para fora. O nome digitado pela criança e o progresso ficam só no navegador dela.

---
© EdTech Paula Peclat · Educação Tecnológica
