//Calcular a área total de uma residência (sala, cozinha, etc.)


let areaTotal = 0;
let continuar = "";
let mensagem = "Áreas dos cômodos:\n";

while (continuar.toLowerCase() !== "não" && continuar.toLowerCase() !== "nao") {


    let comodo = prompt("Digite o nome do cômodo:");
    let compComodo = parseFloat(prompt("Digite o comprimento do(a) " + comodo + " (metros):"));
    let largComodo = parseFloat(prompt("Digite a largura do(a) " + comodo + " (metros):"));

    let areaComodo = compComodo * largComodo;
    areaTotal += areaComodo;

    mensagem += comodo + ": " + areaComodo.toFixed(2) + " m²\n";

    continuar = prompt("Deseja calcular a área de outro cômodo? (sim/não):");
}

mensagem += "\nÁrea total da residência: " + areaTotal.toFixed(2) + " m²";

alert(mensagem);
