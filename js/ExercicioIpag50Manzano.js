// Ler valores positivos até que um valor negativo seja informado.


let numeros = [];
let entrada;

do {
    entrada = parseInt(prompt("Digite um valor inteiro (negativo para encerrar):"));
    if (entrada >= 0) {
        numeros.push(entrada);
        // adiciona um novo elemento no final do array
    }
} while (entrada >= 0);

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
