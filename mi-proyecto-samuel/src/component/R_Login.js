// Importamos useState para manejar los campos del formulario
import { useState } from "react";

// Importamos useNavigate para redirigir al usuario después del login
import { useNavigate } from "react-router-dom";

// Importamos los estilos del componente
import "./styiles.css";

/**
 * Componente Login
 * Permite al usuario iniciar sesión en el sistema DATIUM.
 * Se conecta al endpoint de Node.js para verificar las credenciales en la BD.
 */
function Login() {

    // Estado para almacenar el nombre de usuario ingresado
    const [usuario, setUsuario] = useState("");

    // Estado para almacenar la contraseña ingresada
    const [contrasena, setContrasena] = useState("");

    // Hook para navegar entre rutas después del login exitoso
    const navigate = useNavigate();

    /**
     * Función que maneja el envío del formulario de login.
     * Valida los campos, envía las credenciales al backend
     * y redirige al inicio si el login es exitoso.
     * @param {Event} e - Evento del formulario
     */
    const manejarLogin = (e) => {
        // Evita que la página se recargue al enviar el formulario
        e.preventDefault();

        // Validación de campos vacíos
        if (usuario === "" || contrasena === "") {
            alert("Todos los campos son obligatorios");
            return;
        }

        // Enviamos las credenciales al backend de Node.js
        fetch("https://api-datium.onrender.com/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            // Enviamos usuario y contraseña en formato JSON
            body: JSON.stringify({ user: usuario, password: contrasena })
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            // Si el backend retorna mensaje de éxito redirige al inicio
            if (data.message) {
                alert("Bienvenido " + usuario);
                navigate("/inicio");
            } else {
                // Si las credenciales son incorrectas muestra un mensaje
                alert("Credenciales incorrectas");
            }
        })
        .catch(error => {
            // Manejo de errores de conexión
            alert("Error de conexion: " + error);
        });
    };

    return (
        <div className="login-body">

            {/* Encabezado con el título del sistema */}
            <header className="login-header">
                <h1>Login</h1>
                <p>Sistema de gestión médica</p>
            </header>

            {/* Contenedor principal del formulario de login */}
            <div className="contenedor-login">

                {/* Logo de la aplicación */}
                <div className="login-logo">
                    <img src="logo.jpg" alt="logo" />
                </div>

                {/* Caja del formulario de inicio de sesión */}
                <div className="login-box">
                    <h2>Inicio de sesión</h2>

                    <form onSubmit={manejarLogin}>

                        {/* Campo de usuario */}
                        <label>Usuario</label>
                        <input
                            type="text"
                            placeholder="Ingrese su usuario"
                            value={usuario}
                            onChange={(e) => setUsuario(e.target.value)}
                        />

                        {/* Campo de contraseña */}
                        <label>Contraseña</label>
                        <input
                            type="password"
                            placeholder="Ingrese su contraseña"
                            value={contrasena}
                            onChange={(e) => setContrasena(e.target.value)}
                        />

                        {/* Botón de envío del formulario */}
                        <button type="submit">Ingresar</button>
                    </form>

                    {/* Enlace para recuperar contraseña */}
                    <a href="#">Olvidaste la contraseña?</a>
                </div>
            </div>
        </div>
    );
}

// Exportamos el componente para usarlo en App.js
export default Login;