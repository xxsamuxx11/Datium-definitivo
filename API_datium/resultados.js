const express = require("express");
const conexion = require("./conexion.js");
const app = express();

const cors = require("cors");
app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowHeaders: ["Content-Type"]
}));

app.use(express.json());

app.post("/api/resultados", (req, res) => {

    const sql = "SELECT * FROM resultados WHERE historial_id = ?";

    conexion.query(sql, [req.body.historial_id], (error, resultados) => {
        if (error) {
            console.error(error);
            res.status(500).json({ error: "Error al obtener los resultados", err: error });
        } else {
            res.json({ message: "Resultados obtenidos correctamente", resultados: resultados });
        }
    });

});

app.listen(5001, () => {
    console.log("Servidor escuchando en el puerto 5001");
});