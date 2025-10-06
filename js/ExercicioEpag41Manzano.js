// equacao de 2° grau

alert("Equação do 2° grau: ax² + bx + c = 0");

let a = parseFloat(prompt("Digite o valor de a:"));
let b = parseFloat(prompt("Digite o valor de b:"));
let c = parseFloat(prompt("Digite o valor de c:"));

let delta = Math.pow(b,2) - 4 * a * c;

if(delta < 0){
    alert("A equação não possui raízes reais.");
}
else{
    let x1 = (-b + Math.sqrt(delta)) / (2 * a);
    let x2 = (-b - Math.sqrt(delta)) / (2 * a);
    alert(`As raízes da equação são:\nx1 = ${x1.toFixed(2)}\nx2 = ${x2.toFixed(2)}`);
}
