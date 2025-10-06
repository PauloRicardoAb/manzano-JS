// ELEIÇÕES

alert("ELEIÇÕES");

let votos_a = parseInt(prompt("Digite os votos para o candidato A:"));
let votos_b = parseInt(prompt("Digite os votos para o candidato B:"));
let votos_c = parseInt(prompt("Digite os votos para o candidato C:"));
let votos_nulos = parseInt(prompt("Digite a quantidade de votos nulos:"));
let votos_branco = parseInt(prompt("Digite a quantidade de votos em branco:"));

let total_eleitores = votos_a + votos_b + votos_c + votos_nulos + votos_branco;

let perc_validos = ((votos_a + votos_b + votos_c) * 100) / total_eleitores;
let perc_a = (votos_a * 100) / total_eleitores;
let perc_b = (votos_b * 100) / total_eleitores;
let perc_c = (votos_c * 100) / total_eleitores;
let perc_nulos = (votos_nulos * 100) / total_eleitores;
let perc_branco = (votos_branco * 100) / total_eleitores;

let resultado = 
  "Total de eleitores: " + total_eleitores + "\n" +
  "Percentual de votos válidos: " + perc_validos.toFixed(2) + "%\n" +
  "Percentual de votos para o candidato A: " + perc_a.toFixed(2) + "%\n" +
  "Percentual de votos para o candidato B: " + perc_b.toFixed(2) + "%\n" +
  "Percentual de votos para o candidato C: " + perc_c.toFixed(2) + "%\n" +
  "Percentual de votos nulos: " + perc_nulos.toFixed(2) + "%\n" +
  "Percentual de votos em branco: " + perc_branco.toFixed(2) + "%";

alert(resultado);
