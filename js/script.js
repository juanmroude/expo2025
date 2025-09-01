// Fecha de la Expo (4 de septiembre 2025)
const fechaExpo = new Date("Sep 4, 2025 00:00:00").getTime();

function actualizarContador() {
  const ahora = new Date().getTime();
  const diferencia = fechaExpo - ahora;

  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

  const contador = document.getElementById("contador");
  if (diferencia > 0) {
    contador.innerHTML = `Faltan <span class="text-danger">${dias}</span> días para la Expo Técnica 2`;
  } else {
    contador.innerHTML = "La Expo Técnica 2 ya comenzó! ??";
  }
}

// Actualiza cada d�a
setInterval(actualizarContador, 1000 * 60 * 60);
actualizarContador();
