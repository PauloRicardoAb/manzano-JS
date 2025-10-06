// Leitura de valores positivos e cálculo da média

let numero;
let total_valores = 0;
let soma = 0;
let media;

do {
    numero = parseFloat(prompt("Digite um valor positivo (negativo para encerrar):"));

    if (numero >= 0) {
        soma += numero;
        total_valores += 1;
    }
} while (numero >= 0);

if (total_valores === 0) {
    alert("Nenhum valor positivo foi informado.");
}
else {
    media = soma / total_valores;

    alert(
        "Total de valores lidos: " + total_valores + "\n" +
        "Somatório: " + soma.toFixed(2) + "\n" +
        "Média aritmética: " + media.toFixed(2)
    );
}
