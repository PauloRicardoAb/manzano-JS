// Conversão de real para dólar

alert("REAL PARA DÓLAR");

let cotacao = parseFloat(prompt("Digite a cotação do dólar:"));
let reais = parseFloat(prompt("Digite a quantidade de reais disponível:"));

let dolares = reais / cotacao;

alert(`O valor em dólares é: US$ ${dolares.toFixed(2)}`);
