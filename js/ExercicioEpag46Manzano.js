// potencias de 3 com expoente de 0 a 15

alert('Potências de 3 com expoente de 0 a 15 (no console)');

let resultado = 1;

for (let expoente = 0; expoente <= 15; expoente++) {
    if (expoente > 0) {
        resultado *= 3;
    }
    console.log(`3 elevado a ${expoente} =   ${resultado}`);
}