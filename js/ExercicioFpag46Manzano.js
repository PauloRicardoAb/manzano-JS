// Potência de um número qualquer com um expoente qualquer

alert("Potência de um número qualquer com um expoente qualquer");

let base = parseFloat(prompt("Digite o valor da base da potência:"));
let expoente = parseInt(prompt("Digite o valor do expoente da potência:"));

let resultado;

if (expoente === 0) {
    resultado = 1;
}
else {
    resultado = base;

    if (expoente > 1) {
        for (let contadora = 2; contadora <= expoente; contadora++) {
            resultado *= base;
        }
    }
    else if (expoente < 0) {
        for (let contadora = -2; contadora >= expoente; contadora--) {
            resultado *= base;
        }
        resultado = 1 / resultado;
    }
}

alert(base + " elevado a " + expoente + " = " + resultado);
