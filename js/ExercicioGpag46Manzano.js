// Sequência de Fibonacci até o 15º termo

alert("Mostrar a sequência de Fibonacci até o 15º termo (console)");

let anterior = 0;
let atual = 1;
let termo;

console.log(atual); // primeiro termo

for (let contadora = 0; contadora < 15; contadora++) {
    termo = atual + anterior;
    console.log(termo);
    anterior = atual;
    atual = termo;
}
