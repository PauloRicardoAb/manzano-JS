// Saudação diferente para sexo masculino e feminino


alert("SAUDAÇÃO");

let nome = prompt("Digite o nome:");
let sexo = prompt("Digite o sexo ( M / F ):").toLowerCase();

if (sexo == "m") {
    alert(`Ilmo Sr. ${nome}`);
} else if (sexo == "f") {
    alert(`Ilma Sra. ${nome}`);
} else {
    alert("Sexo inválido");
}
