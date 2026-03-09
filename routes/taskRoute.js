const express = require('express'); // Importem el framework Express
const router = express.Router(); // Creem un objecte router per gestionar rutes
const taskController = require('../controllers/taskController'); // Importem el controlador de tasques

// Definició de la ruta per obtenir totes les tasques (GET /)
router.get('/', taskController.getTasks); // Quan rebi un GET, executa getTasks

// Definició de la ruta per crear una nova tasca (POST /)
router.post('/', taskController.createTask); // Quan rebi un POST, executa createTask

// Definició de la ruta per obtenir una tasca concreta per la seva ID (GET /:id)
router.get('/:id', taskController.getTaskById); // Quan rebi un GET amb ID, executa getTaskById

// Definició de la ruta per actualitzar una tasca existent (PUT /:id)
router.put('/:id', taskController.updateTask); // Quan rebi un PUT, executa updateTask

// Definició de la ruta per esborrar una tasca (DELETE /:id)
router.delete('/:id', taskController.deleteTask); // Quan rebi un DELETE, executa deleteTask

module.exports = router; // Exportem el router perquè l'app el pugui fer servir

