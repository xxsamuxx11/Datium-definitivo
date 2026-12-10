const mysql2 = require("mysql2");

const conexion = mysql2.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "root",
    database: process.env.DB_NAME || "proyecto_samuel",
    port: process.env.DB_PORT || 3310,
    ssl: process.env.DB_HOST ? { rejectUnauthorized: true } : undefined
}); 

conexion.connect((error) => {
    if(error){
        console.error("Error al conectar a la base de datos: " + error.message);
        return;
    }
    console.log("Conexión exitosa a la base de datos");
});

module.exports = conexion;
