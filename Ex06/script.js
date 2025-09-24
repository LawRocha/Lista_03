function calc(op) {
  let v1 = document.getElementById("v1").value;
  let v2 = document.getElementById("v2").value;
  if (v1 === "" || v2 === "") {
    alert("Não é possivel calcular, digite os DOIS números para prosseguirmos");
    return;
  }
  v1 = Number(v1);
  v2 = Number(v2);
  let res = 0;
  if (op === '+') res = v1 + v2;
  if (op === '-') res = v1 - v2;
  if (op === '*') res = v1 * v2;
  if (op === '/') {
    if (v2 === 0) {
      alert("Não é possível dividir por zero! tente novamente.");
      return;
    }
    res = v1 / v2;
  }
  document.getElementById("resultado").value = res;
}