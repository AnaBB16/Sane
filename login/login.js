function loginUsuario() {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;
  const paciente = document.getElementById("Sou Paciente").checked;
  const psicologo = document.getElementById("Sou psicologo").checked;

  if (email === "" || senha === "") {
    alert("Por favor, preencha o email e a senha");
    return;
  }

  if (paciente) {
    if (email === "paciente@sane.com" && senha === "1234") {
      alert("Bem vindo, paciente!");
      window.location.href = "area-paciente.html";
    } else {
      alert("Email ou senha de paciente incorretos.");
    }
  } else if (psicologo) {
    // Verifica login de exemplo do Psicólogo
    if (email === "psicologo@sane.com" && senha === "1234") {
      alert("Bem-vindo, Psicólogo!");
      window.location.href = "profissionais.html"; // Redireciona
    } else {
      alert("E-mail ou senha de psicólogo incorretos.");
    }
  } else {
    alert("Selecione se você é Paciente ou Psicólogo.");
  }
}

loginUsuario();
