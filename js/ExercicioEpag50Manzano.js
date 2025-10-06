// Elaborar um programa que efetue a leitura de 15 valores numéricos inteiros e no final apresente o
// total do somatório da fatorial de cada valor lido.

let numero;
let fatorial;
let soma_fatoriais = 0;

alert('Fatorial de 15 numeros (no console) + soma dos fatoriais:');

for (let i = 1; i <= 15; i++) {
    numero = parseInt(prompt(`Digite o ${i}° valor inteiro`));
    
    fatorial = 1;

    for (let auxiliar = 1; auxiliar <= numero ; auxiliar++) {
        fatorial *= auxiliar;     
    }
    console.log(`O fatorial de ${numero} é ${fatorial}`)
    soma_fatoriais += fatorial
}

alert(`A soma dos fatoriais é ${soma_fatoriais}`)