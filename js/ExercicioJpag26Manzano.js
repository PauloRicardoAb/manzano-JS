//Conversão de dólar para real

alert("DÓLAR PARA REAL");

let cotacao = parseFloat(prompt("Digite a cotação do dólar:"));
let dolares = parseFloat(prompt("Digite a quantidade de dólares disponível:"));

let reais = cotacao * dolares;

alert(`O valor em reais é: R$ ${reais.toFixed(2)}`);
