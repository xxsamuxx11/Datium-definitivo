import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./component/R_Login";
import Inicio from "./component/R_inicio";  
import FormularioPaciente from "./component/R_pacientes";
import Resultados from "./component/R_resultados";
function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/inicio" element={<Inicio />} />
                <Route path="/" element={<Login />} />
                <Route path="/pacientes" element={<FormularioPaciente />} />
                <Route path="/resultados" element={<Resultados />}/>
            </Routes>
        </BrowserRouter>
    );
}

export default App;