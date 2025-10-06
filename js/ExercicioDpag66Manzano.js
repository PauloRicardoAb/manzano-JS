// somatorio dos valores pares de 1 ate 500 utilizando on laco for

let soma = 0;

for (let i = 0; i < 501; i++) { 
    if(i % 2 == 0){
        soma += i
    } 
    console.log(soma)
}
alert(`A soma dos valores pares de 1 ate 500 é: ${soma}`)