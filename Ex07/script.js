function entrar() {
  let login = document.getElementById("login").value;
  let senha = document.getElementById("senha").value;
  let confirmar = document.getElementById("confirmar").value;
  if (login === "") {
    alert("Digite o login!");
    return;
  }
  if (senha !== confirmar) {
    alert("As senhas não coincidem!");
    document.getElementById("senha").value = "";
    document.getElementById("confirmar").value = "";
    return;
  }
  alert("Todos os campos foram digitados corretamente!");
}
function limpar() {
  document.getElementById("login").value = "";
  document.getElementById("senha").value = "";
  document.getElementById("confirmar").value = "";
}