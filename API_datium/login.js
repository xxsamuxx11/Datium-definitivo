//importamos las librerias express para poder crear servidores web 
const express = require("express");
//importamos la conexion a la base de datos
const conexion = require("./conexion.js");
//se crea una instancia de la aplicacion
const app = express();

const cors = require("cors");
app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowHeaders: ["Content-Type"]
}));

// indicamos que pueda recibir datos en formato json
app.use(express.json());

app.use((req, res, next) => {
    console.log("PETICIÓN RECIBIDA:", req.method, req.url);
    next();
});
app.get("/api/prueba", (req, res) => {
    console.log("PRUEBA RECIBIDA");
    res.json({ mensaje: "API funcionando" });
});

app.post("/api/login", (req, res) => {
    console.log("LOGIN RECIBIDO DESDE ANDROID:", req.body);    
    console.log("Datos recibidos:", req.body);
    const { user, password } = req.body;

    const sql = "SELECT id_usuario, usuario, rol FROM usuarios WHERE usuario = ? AND contrasena = ?";

    conexion.query(sql, [user, password], (error, resultados) => {
        if (error) {
            console.error( error);
            res.status(500).json({ error: "Error al realizar la consulta" });
            return;

        }
        if (resultados.length === 0) {
            res.status(401).json({ error: "Usuario o contraseña incorrectos" });
            return;
        } 
        return res.json({
             message: "Inicio de sesión exitoso",
              user: resultados[0],
               rol: resultados[0].rol
            });
    });
}); 
app.listen(4000, () => {
    console.log("Servidor escuchando en el puerto 4000");
}); 