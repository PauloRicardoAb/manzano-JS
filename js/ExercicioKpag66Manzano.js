//Apresentar o valor do fatorial dos valores ímpares de 1 a 10


alert("FATORIAL DOS VALORES ÍMPARES DE 1 A 10 (no console)");

for (let numero = 1; numero <= 10; numero++) {
    if (numero % 2 !== 0) {
        let fatorial = 1;

        for (let auxiliar = 1; auxiliar <= numero; auxiliar++) {
            fatorial *= auxiliar;
        }

        console.log(`Fatorial de ${numero} é ${fatorial}`);
    }
}
