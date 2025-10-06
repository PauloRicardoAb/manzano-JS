// FATORIAL DOS NÚMEROS ÍMPARES DE 1 A 10

let numero = 1;

while (numero <= 10) {
    if (numero % 2 !== 0) {
        let fatorial = 1;
        let auxiliar = 1;

        while (auxiliar <= numero) {
            fatorial *= auxiliar;
            auxiliar += 1;
        }

        console.log("Fatorial de " + numero + " é " + fatorial);
    }

    numero += 1;
}
