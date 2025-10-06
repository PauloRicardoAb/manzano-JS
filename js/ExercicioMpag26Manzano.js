//  Quadrado da soma dos valores A, B e C


alert("QUADRADO DA SOMA DE A, B, C");

let a = parseFloat(prompt("Digite o valor de A:"));
let b = parseFloat(prompt("Digite o valor de B:"));
let c = parseFloat(prompt("Digite o valor de C:"));

let soma = a + b + c;

let resultado = Math.pow(soma, 2);

alert(`O quadrado da soma é: ${resultado.toFixed(2)}`);
