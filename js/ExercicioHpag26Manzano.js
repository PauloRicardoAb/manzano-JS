// Cálculo de volume de uma caixa retangular


alert("CALCULAR O VOLUME DE UMA CAIXA RETANGULAR");

let comprimento = parseFloat(prompt("Digite o comprimento da caixa:"));
let largura = parseFloat(prompt("Digite a largura da caixa:"));
let altura = parseFloat(prompt("Digite a altura da caixa:"));

let volume = comprimento * largura * altura;

alert("O volume da caixa retangular é: " + volume.toFixed(2));