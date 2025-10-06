// somatorio dos valores pares de 1 ate 500 laco do while

let numero = 1;
let soma = 0;

do {
    if(numero % 2 == 0){
        soma += numero
    }
    numero++
    console.log(soma)
    
} while (numero<501);
alert(`A soma dos valores pares de 1 ate 500 é: ${soma}`)