// Sequência de missões. Para adicionar uma nova missão:
// 1. crie a pasta missoes/NN-nome-da-missao/ com um index.html
// 2. acrescente um item no fim desta lista (na ordem em que a aluna deve fazer)
// "chave" é a chave de localStorage que a missão usa para guardar as estrelas.
window.MISSOES = [
  {
    numero: 1,
    titulo: "Laboratório da Lógica",
    pasta: "missoes/01-laboratorio-da-logica/",
    chave: "laboratorio-logica-v1",
    etapas: 6,
    modo: "Com a professora",
    nivel: "Python · intermediário",
    conceitos: ["variáveis", "if/elif/else", "and/or/not", "for e while", "indentação", "bugs"],
    resumo: "Rastrear variáveis, prever saídas, montar código embaralhado e caçar bugs."
  },
  {
    numero: 2,
    titulo: "Missão Solo Python",
    pasta: "missoes/02-missao-solo-python/",
    chave: "missao-solo-python-v1",
    etapas: 6,
    modo: "Sozinha",
    nivel: "Python · intermediário",
    conceitos: [">=", "!=", "for em texto", "range com passo", "%", "mensagens de erro"],
    resumo: "Situações novas para praticar sem ajuda, com dicas por etapas e relatório de tentativas."
  }
];
