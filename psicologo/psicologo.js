const cadastro = document.querySelector("#cadastro");

cadastro.addEventListener("submit", (evento) => {
  evento.preventDefault();
  alert("Cadastro realizado! Faça seu login para entrar na sua conta.");
  window.location.href = "../login/login.html";
});
