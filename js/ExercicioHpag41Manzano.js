// Verificar o maior e menor número digitado


alert("VERIFICAR O MAIOR E MENOR NÚMERO DIGITADO (console)");

let numeros = [];

for (let i = 1; i <= 5; i++) {
    let valor = parseInt(prompt("Digite o " + i + "° número:"));
    numeros.push(valor);
    // adiciona mais um elemento no final do array e retorna o novo comprimento
}

let maior = numeros[0];
let menor = numeros[0];

for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > maior) {
        maior = numeros[i];
    } else if (numeros[i] < menor) {
        menor = numeros[i];
    }
}

console.log("O maior número é: " + maior);
console.log("O menor número é: " + menor);
