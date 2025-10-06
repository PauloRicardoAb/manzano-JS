// calcular valor dos juros

alert('Calculo de juros');

let valor = parseFloat(prompt('Digite o valor original da prestacao:'));
let taxa = parseFloat(prompt('Digite a taxa de juros (em %):'));
let tempo = parseInt(prompt('Digite o tempo de atraso (meses):'));

prestacao = valor + (valor + (valor * taxa / 100) * tempo);

alert(`O valor da prestacao com juros é: R$ ${prestacao.toFixed(2)}`);
