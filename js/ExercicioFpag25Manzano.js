    // TROCA DE VALORES

alert("TROCA DE VALORES");

let a = prompt("Digite o valor de A:");
let b = prompt("Digite o valor de B:");

let aux = a;
a = b;
b = aux;

alert(`Valores trocados:\nA = ${a}\nB = ${b}`);
