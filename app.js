const express = require('express'); // Importem el framework Express
const taskRoute = require('./routes/taskRoute'); // Importem les rutes de les tasques

const app = express(); // Creem l'instància de l'aplicació Express

app.use(express.json()); // Middleware per poder rebre i llegir dades en format JSON

// Registrem les rutes que penjaran de /api/tasks
app.use('/api/tasks', taskRoute); // Totes les rutes de tasques començaran per aquest prefix

// Ruta base per comprovar que l'API està activa
app.get('/', (req, res) => { // Definim el comportament de l'arrel de l'API
    res.send('API de Tasques en funcionament! 🚀'); // Enviem un missatge de confirmació
});

module.exports = app; // Exportem l'objecte app per configurar el servidor a index.js
