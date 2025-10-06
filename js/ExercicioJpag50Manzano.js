// Resultado inteiro da divisão de dois números quaisquer


let dividendo = parseInt(prompt("Digite o valor do dividendo:"));
let divisor = parseInt(prompt("Digite o valor do divisor:"));

if (divisor <= 0) {
    alert("O divisor deve ser maior que zero.");
}
else {
    let quociente = 0;

    while (dividendo >= divisor) {
        dividendo -= divisor;
        // subtrai o divisor do dividendo
        quociente++;
    }

    alert(`Resultado inteiro da divisão: ${quociente}`);
}
