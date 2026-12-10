// Header planos
const logo_container = document.querySelector(".logo_container");
const btnEntre = document.querySelector("#entre");

logo_container.addEventListener("click", () => {
  window.scrollTo({ top: 0 });
});

btnEntre.addEventListener("click", () => {
  window.open("", "_blank", "noopener");
});

// Botões

const btnManter = document.querySelector("#btnManter");
const btnAssinar = document.querySelector("#btnAssinar");
const btnInfo = document.querySelector("#btnInfo");

// btnManter.addEventListener("click", () => {
//   window.open("", "_blank", "noopener");
// });

// btnAssinar.addEventListener("click", () => {
//   window.open("", "_blank", "noopener");
// });

// btnInfo.addEventListener("click", () => {
//   window.open("", "_blank", "noopener");
// });

// Footer

const logoFooter = document.querySelector(".footer_logo");

logoFooter.addEventListener("click", () => {
  window.scrollTo({ top: 0 });
});
