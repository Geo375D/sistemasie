
const usuarioGuardado = "25300930";
const contrasenaGuardada = "Squirtle_2007";

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const contrasena = document.getElementById("contrasena").value;

    if (usuario === usuarioGuardado && contrasena === contrasenaGuardada) {

        window.location.href = "inicio.html";

    } else {

        document.getElementById("mensaje").textContent =
            "Usuario o contraseña incorrectos.";

    }

});
