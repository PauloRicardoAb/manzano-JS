// Modulo de um numero positivo ou negativo

let numero = parseInt(prompt('Digite o numero que deseja saber o modulo (positivo ou negativo):'));

if(numero<0){
    alert(`${numero * -1}`);
}
else{
    alert(numero)
}