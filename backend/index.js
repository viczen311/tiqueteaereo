/* eslint-disable no-undef */
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Configura con tus datos de Workbench
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', 
  password: '1234',
  database: 'sistema_aereo'
});

db.connect((err) => {
  if (err) return console.log("Error: ", err);
  console.log("✅ ¡Conectado a MySQL Workbench!");
});

// RUTA PARA GUARDAR LA RESERVA EN WORKBENCH
app.post('/api/reservar', (req, res) => {
  const { nombre, documento } = req.body;
  
  // IMPORTANTE: Verifica que tu tabla se llame 'pasajeros' en Workbench
  const sql = "INSERT INTO pasajeros (nombre, documento) VALUES (?, ?)";
  
  db.query(sql, [nombre, documento], (err, result) => {
    if (err) {
      console.log("❌ Error al insertar:", err);
      return res.status(500).json({ message: "Error en la base de datos" });
    }
    console.log("✅ Pasajero guardado con éxito");
    return res.json({ message: "Reserva creada" });
  });
});
app.listen(3001, () => {
  console.log("🚀 Servidor backend en el puerto 3001");
});

// Ruta para obtener todos los pasajeros de la base de datos
app.get('/api/pasajeros', (req, res) => {
  const sql = "SELECT * FROM pasajeros"; // Asegúrate que tu tabla en Workbench se llame así
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    return res.json(result);
  });
});