// Potências de 3 com expoente de 0 a 15

alert("Potências de 3 com expoente de 0 a 15 (console)");

let resultado = 1;

for (let contadora = 0; contadora <= 15; contadora++) {
    console.log("3 elevado a " + contadora + " = " + resultado);
    resultado *= 3;
}
