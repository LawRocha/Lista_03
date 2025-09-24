function calcular() {
  let n1 = Number(document.getElementById("n1").value);
  let n2 = Number(document.getElementById("n2").value);
  let soma = n1 + n2;
  if (soma >= 60) {
    alert("Você foi aprovado!");
  } else {
    alert("Você foi reprovado!");
  }
}