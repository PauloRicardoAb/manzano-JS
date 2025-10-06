// Media de notas do aluno, novo exame + aprovação/reprovação

let nota1 = parseFloat(prompt("Digite a primeira nota: "))
let nota2 = parseFloat(prompt("Digite a segunda nota: "))
let nota3 = parseFloat(prompt("Digite a terceita nota: "))
let nota4 = parseFloat(prompt("Digite a quarta nota: "))

let media = (nota1 + nota2 + nota3 + nota4) / 4
alert(`A média do aluno é: ${media.toFixed(2)}`)

if (media >= 7) {
    alert(`Aluno Aprovado!`)
}
else{
    let exame = parseFloat(prompt("Digite a nota do exame: "))
    let novaMedia = (media + exame) / 2

    if(novaMedia >= 5){
        alert(`Aluno aprovado no exame! Com nova média de: ${novaMedia.toFixed(2)}`)
    }  
    else{
        alert(`Aluno reprovado! Com nova média de: ${novaMedia.toFixed(2)}`)
    }
}