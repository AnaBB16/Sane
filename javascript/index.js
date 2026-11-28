// Header
const logo_container = document.querySelector(".logo_container");
const inicio = document.querySelector("#inicio");

logo_container.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

inicio.addEventListener("click", (evento) => {
  evento.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Section um

const btnCadastro = document.querySelector("#cadastro");
const btnPsicologo = document.querySelector("#psicologo");

btnCadastro.addEventListener("click", () => {
  window.location.href = "";
});

btnPsicologo.addEventListener("click", () => {
  window.location.href = "";
});

// Section dois

const btnSaibaMais = document.querySelector("#saiba_mais");

btnSaibaMais.addEventListener("click", () => {
  window.location.href = "";
});
