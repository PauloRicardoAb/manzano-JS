// Apresentar os resultados de uma tabuada de multiplicar (de 1 até 10) de um número qualquer.

let num = parseInt(prompt('Digite o numero que deseja saber a Tabuada (no console):'));

let i = 1;

while (i<11){
    console.log(`${num} x ${i} = ${num * i}`)
    i++
}