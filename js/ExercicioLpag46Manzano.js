// Ler valores positivos até que um valor negativo seja informado.

alert("Maior e menor valor digitado");

let numeros = [];
let numero = parseInt(prompt("Digite um valor inteiro (negativo para encerrar):"));

while (numero >= 0) {
    numeros.push(numero);
    // adiciona o numero no array
    numero = parseInt(prompt("Digite outro valor (negativo para encerrar):"));
}

if (numeros.length === 0) {
    alert("Nenhum valor positivo foi informado.");
}
else {
    let maior = numeros[0];
    let menor = numeros[0];

    for (let i = 1; i < numeros.length; i++) {
        if (numeros[i] > maior) {
            maior = numeros[i];
        }
        if (numeros[i] < menor) {
            menor = numeros[i];
        }
    }

    alert(`Maior valor informado: ${maior}\nMenor valor informado: ${menor}`);
}
