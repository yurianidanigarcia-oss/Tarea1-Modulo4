const form = document.querySelector(".contacto-form");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  // Capturar valores
  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  let errores = [];

  // Validaciones
  if (nombre === "") {
    errores.push("El nombre es obligatorio");
  }

  if (email === "") {
    errores.push("El correo es obligatorio");
  } else if (!validarEmail(email)) {
    errores.push("El correo no es válido");
  }

  if (mensaje === "") {
    errores.push("El mensaje es obligatorio");
  } else if (mensaje.length < 10) {
    errores.push("El mensaje debe tener al menos 10 caracteres");
  }

  // Mostrar resultado
  mostrarErrores(errores);

  // Si no hay errores
  if (errores.length === 0) {
    alert("✅ Formulario enviado correctamente");
    form.reset();
  }
});

// Función validar email
function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Mostrar errores en pantalla
function mostrarErrores(errores) {
  let contenedor = document.querySelector(".errores");

  if (!contenedor) {
    contenedor = document.createElement("div");
    contenedor.classList.add("errores");
    form.prepend(contenedor);
  }

  contenedor.innerHTML = "";

  if (errores.length > 0) {
    errores.forEach(error => {
      const p = document.createElement("p");
      p.textContent = "⚠️ " + error;
      contenedor.appendChild(p);
    });
  }
}