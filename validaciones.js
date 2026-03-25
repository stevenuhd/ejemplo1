function mostrarAlerta(texto, tipo) {
  const contenedorAlerta = document.getElementById("liveAlertPlaceholder");
  contenedorAlerta.innerHTML = "";

  const alerta = document.createElement("div");
  alerta.className = "alert alert-" + tipo;
  alerta.textContent = texto;

  contenedorAlerta.appendChild(alerta);
}

function validarCorreo(correo) {
  return correo.includes("@") && correo.includes(".");
}

function validarFormulario() {
  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const mensaje = document.getElementById("mensaje");

  if (nombre.value === "" || correo.value === "" || mensaje.value === "") {
    mostrarAlerta(
      "Por favor, completa todos los campos del formulario.",
      "danger",
    );
  } else if (!validarCorreo(correo.value)) {
    mostrarAlerta("el correo es invalido", "danger");
  } else {
    mostrarAlerta("formulario enviado correctamente", "success");
    nombre.value = "";
    correo.value = "";
    mensaje.value = "";
  }
}
