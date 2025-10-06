//Ler 10 valores, mostrar a soma e média deles


alert("Soma e média de 10 valores");

let soma = 0;

for (let contadora = 1; contadora <= 10; contadora++) {
    let numero = parseFloat(prompt("Digite o " + contadora + "º valor:"));
    soma += numero;
}

let media = soma / 10;

alert(`Somatorio dos valores: ${soma.toFixed(2)}\nMédia aritmetica: ${media.toFixed(2)}`);
