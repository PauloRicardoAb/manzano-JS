// Soma e média dos valores pares entre 50 e 70

alert("Soma e média de valores pares de 50 a 70");

let soma = 0;
let quantidadePares = 0;

for (let numero = 50; numero <= 70; numero++) {
    if (numero % 2 === 0) {
        soma += numero;
        quantidadePares++;
    }
}

let media = soma / quantidadePares;

alert(`Soma dos pares de 50 a 70: ${soma}\nMédia dos pares: ${media.toFixed(2)}`);
