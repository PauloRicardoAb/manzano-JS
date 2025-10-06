// Mostrar a sequência de Fibonacci até o 15º termo

alert("Mostrar a sequência de Fibonacci até o 15º termo:\n");

let anterior = 0;
let atual = 1;

console.log(atual); // primeiro termo

for (let contadora = 0; contadora < 15; contadora++) {
    let resultado = atual + anterior;
    console.log(resultado);
    anterior = atual;
    atual = resultado;
}
