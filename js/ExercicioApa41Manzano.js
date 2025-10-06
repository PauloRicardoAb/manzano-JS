// Calcular a diferenca entre o maior e manor valor

alert('Diferenca entre maior e menor valor')

let a = parseFloat(prompt("Digite o primeiro valor: "))
let b = parseFloat(prompt("Digite o segundo valor: "))

let diferenca = Math.abs(a - b)
// esse metodo Math.abs() retorna o valor absoluto (distancia entre o numero de 0), ou seja, smpre vai ser positivo

alert(`A diferenca entre ${a} e ${b} é ${diferenca}`)