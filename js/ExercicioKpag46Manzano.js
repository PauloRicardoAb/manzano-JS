// Calcular a área total de uma residência (sala, cozinha, etc.)

alert("Calcular área de cômodos da casa e área total");

let areaTotal = 0;
let continuar = "";
let mensagem = "Áreas dos cômodos:\n";

while (
    continuar.toLowerCase() !== "nao" &&
    continuar.toLowerCase() !== "n" &&
    continuar.toLowerCase() !== "não"
) {
    let comodo = prompt("Digite o nome do cômodo:");
    let compComodo = parseFloat(prompt(`Digite o comprimento do(a) ${comodo} (metros):`));
    let largComodo = parseFloat(prompt(`Digite a largura do(a) ${comodo} (metros):`));

    let areaComodo = compComodo * largComodo;
    areaTotal += areaComodo;

    mensagem += `${comodo}: ${areaComodo.toFixed(2)} m²\n`;
    // adicionando os comodos e areas na msg, e quebrando a linha

    continuar = prompt("Deseja calcular a área de outro cômodo? (sim/não):");
}

mensagem += `\nÁrea total da residência: ${areaTotal.toFixed(2)} m²`;
// aicionadno a area total na msg

alert(mensagem);
