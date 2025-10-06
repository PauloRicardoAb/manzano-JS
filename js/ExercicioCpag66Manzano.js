// c) Apresentar o total da soma obtida dos cem primeiros números inteiros (1+2+3+4+...+98+99+100). 

let soma = 0;
let contadora = 1; 
for(contadora; contadora < 101; contadora++){
    soma += contadora
    console.log(soma)
}
alert(`A soma dos valores de 1 a 100 é: ${soma}`)