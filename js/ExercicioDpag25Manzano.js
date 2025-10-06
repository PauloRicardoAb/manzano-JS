// calcular o gasto de combustivel

let temp = parseFloat(prompt('Digite o tempo gasto na viagem (em horas):'));
let velocidade = parseFloat(prompt('Digite a velocidade média durante a viagem (em km/h):'));

let distancia = temp * velocidade;
let litros = distancia / 12;

alert(`A velocidade média foi de: ${velocidade} km/h\nO tempo gasto na viagem foi de: ${temp} horas\nA distancia percorrida foi de: ${distancia} km\nO total de combustivel gasto na viagem foi de: ${litros.toFixed(2)} litros`);