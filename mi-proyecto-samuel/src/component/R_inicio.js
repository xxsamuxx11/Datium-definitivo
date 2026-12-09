//importamos el hook useNavigate de react-router-dom para poder navegar entre rutas
import { useNavigate } from "react-router-dom";
//importamos los estilos del componente
import "./styles_inicio.css";

// Componente Inicio
function Inicio() {
    // Hook para navegar entre rutas
    const navigate = useNavigate();


    return (
        <>
            {/* Header */}
            <header className="inicio-header">
                <div className="inicio-logo">
                    <img src="logo.jpg" alt="Datium" />
                </div>

                <h1>Página de Inicio</h1>

                <section className="buscador">
                    <input type="text" placeholder="Buscar examenes..." />
                </section>

                <div className="icono_menu">
                    <span>👤</span>
                    <span>🔔</span>
                    <span>✉️</span>
                </div>
            </header>

            {/* Sidebar */}
            <div className="sidebar">
                <ul>
                    <li>
                        <a href="#" className="logo">
                            <span className="icon">☰</span>
                            <span className="text">Datium</span>
                        </a>
                    </li>
                    <li>
                        <a href="#" onClick={() => navigate("/pacientes")}>
                            <span className="icon">👥</span>
                            <span className="text">Registrar usuarios</span>
                        </a>
                    </li>
                    <li>
                        <a href="#" onClick={() => navigate("/resultados")}>
                            <span className="icon">📝</span>
                            <span className="text">Consultar resultados</span>
                        </a>
                    </li>
                    <li>
                        <a href="#" onClick={() => navigate("/")}>
                            <span className="icon">➜</span>
                            <span className="text">Salir</span>
                        </a>
                    </li>
                </ul>
            </div>

            {/* Main */}
            <main 
            className="inicio-main"
            style={{ 
                backgroundImage: "url('/doctor.jpg')",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right bottom",
                backgroundSize: "clamp(250px, 38vw, 620px)"
            }}>
                <section className="mensaje_principal">
                    <h2>Tu salud es nuestra prioridad</h2>
                    <p>
                        Te proporcionamos la mejor atención médica
                        para ayudarte a llevar una vida sana.
                    </p>
                </section>

                <section className="servicios">
                    <article>
                        <img src="cruz.png" alt="cruz" />
                        <h3>atencion primaria</h3>
                        <p>
                            cuidados integrales y personalizados para
                            pacientes de todas las edades.
                        </p>
                    </article>

                    <article className="card">
                        <img src="escudo.png" alt="escudo" />
                        <h3>cuidado preventivo</h3>
                        <p>
                            examenes regulares para tener un seguimiento de tu salud y
                            prevenir enfermedades.
                        </p>
                    </article>

                    <article className="card">
                        <img src="corazon.png" alt="corazon" />
                        <h3>atencion especializada</h3>
                        <p>
                            Nuestro equipo brinda acompañamiento
                            y acceso a su información clínica.
                        </p>
                    </article>
                </section>
            </main>
        </>
    );
}
//exportamos el componente Inicio para que pueda ser utilizado en otras partes de la aplicación
export default Inicio;