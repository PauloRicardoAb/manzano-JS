// calcular a quantidade de grãos em cada casa do tabuleiro de xadrez

let casa = 1;
let graos = 1;
let total = 0;

do {
    total += graos;
    graos *= 2
    casa++
    console.log(graos)
} while (casa<64);

alert(`O total de graos é: ${graos}`)
