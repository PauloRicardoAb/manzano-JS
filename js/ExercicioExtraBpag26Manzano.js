// CALCULAR REAJUSTE SALARIAL

alert("CALCULAR REAJUSTE SALARIAL");

let sm = parseFloat(prompt("Digite o salário mensal atual:"));
let pr = parseFloat(prompt("Digite o percentual de reajuste (%):"));

let ns = sm + (sm * pr / 100);

alert("O novo salário é: R$ " + ns.toFixed(2));

