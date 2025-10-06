// Conversão de Celsius para Fahrenheit de 10 em 10 graus

alert("Celsius para Fahrenheit de 10 em 10 graus (console)");

for (let celsius = 10; celsius <= 100; celsius += 10) {
    let fahrenheit = (celsius * 9 / 5) + 32;
    console.log(celsius + " °C = " + fahrenheit.toFixed(2) + " °F");
}
