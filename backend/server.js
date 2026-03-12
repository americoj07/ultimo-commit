const express = require("express");
const mysql   = require("mysql2");
const cors    = require("cors");

const app = express();

// Middlewares — preparan el servidor para recibir datos
app.use(cors());
app.use(express.json());


const db = mysql.createConnection({
    host    : "localhost",
    user    : "root",          // tu usuario de MySQL
    password: "ame1234",       // tu contraseña de MySQL
    database: "zyntra"         // el nombre de tu base de datos
});

db.connect((err) => {
    if (err) {
        console.error("Error al conectar a MySQL:", err);
        return;
    }
    console.log("Conectado a MySQL ✅");
});


app.post("/register", (req, res) => {

    // 1. Sacamos los datos que mandó el frontend
    const { name, email, password, number } = req.body;

    // 2. Preparamos la pregunta a MySQL
    const sql = "INSERT INTO usuarios (name, email, password, number) VALUES (?, ?, ?, ?)";

    // 3. Ejecutamos la pregunta
    db.query(sql, [name, email, password, number], (err, result) => {

        // Si algo salió mal
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Error al guardar el usuario" });
        }

        // Si todo salió bien
        res.json({ message: "Usuario registrado", id: result.insertId });
    });
});

app.post("/login", (req, res) => {

    // 1. Sacamos los datos que mandó el frontend
    const { email, password } = req.body;

    // 2. Buscamos en MySQL ese email y password
    const sql = "SELECT * FROM usuarios WHERE email = ? AND password = ?";

    // 3. Ejecutamos la búsqueda
    db.query(sql, [email, password], (err, results) => {

        // Si algo salió mal
        if (err) {
            return res.status(500).json({ error: "Error en el servidor" });
        }

        // Si no encontró ningún usuario
        if (results.length === 0) {
            return res.status(401).json({ error: "Email o contraseña incorrectos" });
        }

        // Si encontró el usuario
        res.json({ message: "Acceso permitido", user: results[0] });
    });
});


// FIX: esta línea faltaba — sin ella Express no escucha peticiones
app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000 🚀");
});