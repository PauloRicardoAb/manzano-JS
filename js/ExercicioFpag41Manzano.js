// VALORES EM ORDEM CRESCENTE

alert("VALORES EM ORDEM CRESCENTE\n\nDigite 3 valores distintos");

let vet = [];
let numero;

// preenchendo o array
for (let contadora1 = 0; contadora1 <= 2; contadora1++) {
    numero = parseInt(prompt("Digite um número:"));
    vet[contadora1] = numero;
}

// ordenando os números no array
for (let contadora1 = 0; contadora1 <= 1; contadora1++) {
    for (let contadora2 = contadora1 + 1; contadora2 <= 2; contadora2++) {
        if (vet[contadora1] > vet[contadora2]) {
            let auxiliar = vet[contadora1];
            vet[contadora1] = vet[contadora2];
            vet[contadora2] = auxiliar;
        }
    }
}

// exibindo os valores em ordem crescente
let resultado = "ORDEM CRESCENTE:\n";
for (let contadora1 = 0; contadora1 <= 2; contadora1++) {
    resultado += vet[contadora1] + "\n";
}

alert(resultado);
