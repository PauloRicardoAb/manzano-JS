// NÚMEROS DIVISÍVEIS POR 2 E 3

alert("NÚMEROS DIVISÍVEIS POR 2 E 3");

let n1 = parseInt(prompt("Digite o primeiro número:"));
let n2 = parseInt(prompt("Digite o segundo número:"));
let n3 = parseInt(prompt("Digite o terceiro número:"));
let n4 = parseInt(prompt("Digite o quarto número:"));

let resultado = "";

if (n1 % 2 === 0 && n1 % 3 === 0) {
    resultado += n1 + " é divisível por 2 e 3\n";
}
if (n2 % 2 === 0 && n2 % 3 === 0) {
    resultado += n2 + " é divisível por 2 e 3\n";
}
if (n3 % 2 === 0 && n3 % 3 === 0) {
    resultado += n3 + " é divisível por 2 e 3\n";
}
if (n4 % 2 === 0 && n4 % 3 === 0) {
    resultado += n4 + " é divisível por 2 e 3\n";
}

if (resultado == "") {
    resultado = "Nenhum dos números é divisível por 2 e 3.";
}

alert(resultado);
