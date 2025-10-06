// Calcular o volume de uma lata de óleo

alert('Calcular volume da lata de óleo');

let raio = parseFloat(prompt('Digite o raio da lata:'));

let altura = parseFloat(prompt('Digite a altura da lata:'));

let volume = Math.PI * Math.pow(raio,2) * altura;

alert(`O volume da lata é: ${volume.toFixed(2)}`)