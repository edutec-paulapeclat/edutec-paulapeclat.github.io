// Atividades de robótica com micro:bit. Para adicionar uma nova:
// 1. crie a pasta atividades/NN-nome-da-atividade/ com um index.html
// 2. acrescente um item no fim desta lista
// "chave" é a chave de localStorage que a atividade usa para guardar as estrelas.
window.ATIVIDADES = [
  {
    numero: 1,
    titulo: "Alarme de Emergência",
    pasta: "atividades/01-alarme-de-emergencia/",
    chave: "robotica-alarme-v1",
    modo: "Com a professora",
    nivel: "micro:bit · MakeCode",
    conceitos: ["acelerômetro", "variável booleana", "sempre", "se … então", "LEDs", "som"],
    resumo: "Chacoalhou, o alarme liga: pisca e toca sem parar até alguém tocar no logo."
  },
  {
    numero: 2,
    titulo: "Rastreador Solar",
    pasta: "atividades/02-rastreador-solar/",
    chave: "robotica-rastreador-v1",
    modo: "Com a professora",
    nivel: "micro:bit · MakeCode",
    conceitos: ["sensor de luz", "servomotor", "pinos P0 P1 P2", "comparação", "senão se", "LEDs"],
    resumo: "Um painel que segue o Sol como um girassol: lê dois sensores de luz e vira o servo."
  }
];
