// Importamos los hooks necesarios de React
// useState: para manejar el estado de los resultados
// useEffect: para ejecutar la consulta cuando el componente carga
import { useState, useEffect } from "react";

// Importamos useNavigate para la navegación entre páginas
import { useNavigate } from "react-router-dom";

// Importamos los estilos del componente
import "./resultados.css";

/**
 * Componente Resultados
 * Muestra los resultados de exámenes médicos del paciente.
 * Se conecta al endpoint de Node.js para obtener los datos de la BD.
 */
function Resultados() {

    // Hook para navegar entre rutas
    const navigate = useNavigate();

    // Estado para almacenar la lista de resultados obtenidos de la BD
    const [resultados, setResultados] = useState([]);

    /**
     * useEffect se ejecuta automáticamente cuando el componente carga.
     * Realiza la petición al backend para obtener los resultados.
     * El array vacío [] indica que solo se ejecuta una vez al montar el componente.
     */
    useEffect(() => {
        fetch("https://api-datium.onrender.com/api/resultados", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            // Enviamos el historial_id en el cuerpo de la petición
            body: JSON.stringify({ historial_id: 7 })
           
        })
        .then(response => response.json())
        // Guardamos los resultados en el estado
        .then(data => {
        console.log("Datos recibidos:", data);
        if (Array.isArray(data.resultados)) {
        setResultados(data.resultados);
        } else {
        setResultados([]);
        }
})
        .catch(error => console.log("Error: " + error));
    }, []);

    return (
        <>
            {/* Encabezado de la página */}
            <header className="resultados-header">
                Resultados de examenes
            </header>

            {/* Contenido principal */}
            <main>
                <section>
                    {/* Título de la sección */}
                    <h3 className="titulo_resultados">proximos resultados</h3>

                    {/* Contenedor donde se muestran las tarjetas de resultados */}
                    <div className="contenedor_resultados">

                        {/* Si no hay resultados muestra un mensaje */}
                        {resultados.length === 0 ? (
                            <p>No hay resultados disponibles</p>
                        ) : (
                            /* Recorre el arreglo de resultados y genera una tarjeta por cada uno */
                            resultados.map((r, i) => (
                                <article key={i}>
                                    {/* Número del resultado */}
                                    <h4>Resultado {i + 1}</h4>
                                    {/* Tipo de examen realizado */}
                                    <p>Examen: {r.tipo_examen}</p>
                                    {/* Fecha del examen - se recorta para mostrar solo YYYY-MM-DD */}
                                    <p>Fecha: {r.fecha ? r.fecha.substring(0, 10) : ""}</p>
                                    {/* Contenido o descripción del resultado */}
                                    <p>Contenido: {r.contenido}</p>
                                </article>
                            ))
                        )}
                    </div>

                    {/* Enlaces de navegación */}
                    <div className="enlaces">
                        {/* Botón para volver al menú principal */}
                        <a href="#" onClick={() => navigate("/inicio")}>
                            Volver al menu
                        </a>
                        {/* Enlace de soporte */}
                        <a href="#">
                            si tienes algun fallo comunicarse con xxsamuxxrm11@gmail.com
                        </a>
                    </div>
                </section>
            </main>
        </>
    );
}

// Exportamos el componente para usarlo en App.js
export default Resultados;