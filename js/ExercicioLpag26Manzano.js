// Soma do quadrado dos valores A, B e C


alert("SOMA DO QUADRADO DE A, B, C");

let a = parseFloat(prompt("Digite o valor de A:"));
let b = parseFloat(prompt("Digite o valor de B:"));
let c = parseFloat(prompt("Digite o valor de C:"));

let resultado = (a * a) + (b * b) + (c * c);

alert(`A soma dos quadrados é: ${resultado.toFixed(2)}`);
