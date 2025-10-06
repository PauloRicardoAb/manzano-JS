// Media de notas do aluno

let nota1 = parseFloat(prompt("Digite a primeira nota: "))
let nota2 = parseFloat(prompt("Digite a segunda nota: "))
let nota3 = parseFloat(prompt("Digite a terceita nota: "))
let nota4 = parseFloat(prompt("Digite a quarta nota: "))

let media = (nota1 + nota2 + nota3 + nota4) / 4



if (media >= 5) {
    alert(`A média do aluno é: ${media}\nAluno Aprovado!`)
}
else{
    alert(`A média do aluno é: ${media}\nAluno Reprovado!`)
}