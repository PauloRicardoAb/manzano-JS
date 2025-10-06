// Verificar se o número está dentro da faixa permitida

alert("FAIXA DE NÚMEROS");

let numero = parseInt(prompt("Digite um número:"));

if (numero < 1 || numero > 9) {
    alert(`O número ${numero} está fora da faixa permitida`);
} else {
    alert(`O número ${numero} está dentro da faixa permitida`);
}
