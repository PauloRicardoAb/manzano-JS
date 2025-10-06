// Apresentar número se não for maior que 3


alert("APRESENTAR NÚMERO SE NÃO FOR MAIOR QUE 3");

let numero = parseInt(prompt("Digite um número:"));

if (numero <= 3) {
    alert(`Número informado: ${numero}`);
}
else{
    alert(`O Número nao pode ser informado, deve ser <= 3`);
}
