
function ingresar() {
    const usuario = document.getElementById("usuario").value.trim();
    const contrasena = document.getElementById("contraseña").value.trim();

    if (!usuario || !contrasena) {
        alert("Ingrese usuario y contraseña");
        return;
    }

    fetch("http://localhost:8084/LoginServlet", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "usuario=" + encodeURIComponent(usuario) + "&contrasena=" + encodeURIComponent(contrasena)
    })
    .then(response => response.json())
    .then(data => {
        if (data.mensaje) {
            alert("Bienvenido");
            window.location.href = "inicio.html";
        } else {
            alert("Credenciales incorrectas");
        }
    })
    .catch(error => {
        alert("Error de conexion: " + error);
    });
}

function pacientes(){
    window.location.href="pacientes.html";
}

function resultados(){
    window.location.href="resultados.html";
}
function registrar(event) {
    event.preventDefault();

    const nombre = document.getElementById("P_nombres").value.trim();
    const apellidos = document.getElementById("P_apellidos").value.trim();
    const identificacion = document.getElementById("P_numero_documento").value.trim();
    const correo = document.getElementById("email").value.trim();
    const direccion = document.getElementById("Dirección").value.trim();
    const telefono = document.getElementById("telefono").value.trim();

    if (!nombre || !apellidos || !identificacion || !correo || !direccion || !telefono) {
        alert("Todos los campos son obligatorios");
        return;
    }

    fetch("http://localhost:8085/api/pacientes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nombre: nombre + " " + apellidos,
            identificacion: parseInt(identificacion),
            tipoIdentificacion: "CC",
            direccion: direccion,
            telefono: telefono,
            correo: correo,
            usuarioId: 1
        })
    })
    .then(response => response.json())
    .then(data => {
        alert("Paciente registrado correctamente");
        window.location.href = "inicio.html";
    })
    .catch(error => {
        alert("Error de conexion: " + error);
    });
}