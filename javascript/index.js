// Header
const logo_container = document.querySelector(".logo_container");
const btnEntre = document.querySelector("#entre");

logo_container.addEventListener("click", () => {
  window.scrollTo({ top: 0 });
});

btnEntre.addEventListener("click", () => {
  window.open("login/login.html", "_blank", "noopener");
});

// Section um

const btnCadastro = document.querySelector("#cadastro");
const btnPsicologo = document.querySelector("#psicologo");

btnCadastro.addEventListener("click", () => {
  window.open("cadastro/cadastro.html", "", "noopener");
});

btnPsicologo.addEventListener("click", () => {
  window.open("psicologo/psicologo.html", "", "noopener");
});

// Section dois

const btnSaibaMais = document.querySelector("#saiba_mais");

btnSaibaMais.addEventListener("click", () => {
  window.location.href = "planos/planos.html";
});

// Section cinco

const btnComeceAgora = document.querySelector("#comece_agora");

btnComeceAgora.addEventListener("click", () => {
  window.location.href = "cadastro/cadastro.html";
});

// Footer

const logoFooter = document.querySelector(".footer_logo");

logoFooter.addEventListener("click", () => {
  window.scrollTo({ top: 0 });
});
