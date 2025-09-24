function calcular() {
  let n1 = Number(document.getElementById("n1").value);
  let n2 = Number(document.getElementById("n2").value);
  let soma = n1 + n2;
  if (soma >= 60) {
    alert("Aprovado! Sua nota total foi: " + soma + " pontos.");
  } else {
    let falta = 60 - soma;
    alert("Reprovado! Faltam: " + falta + " pontos.");
  }
}