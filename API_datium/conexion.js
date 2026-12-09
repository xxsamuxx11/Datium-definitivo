const mysql2 = require("mysql2");

const conexion = mysql2.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "proyecto_samuel"
}); 

conexion.connect((error) => {
    if(error){
        console.error("Error al conectar a la base de datos: " + error.message);
        return;
    }
    console.log("Conexión exitosa a la base de datos");
});

module.exports = conexion;