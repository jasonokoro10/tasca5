const mongoose = require('mongoose'); // Importem la llibreria de Mongoose per MongoDB

// Definim l'esquema de la tasca amb les seves propietats
const taskSchema = new mongoose.Schema({ // Iniciem la definició de l'esquema
    title: { // Camp del títol
        type: String, // Tipus de dades: text
        required: true, // Camp obligatori
        trim: true // Neteja espais extrems
    }, // Tanquem títol
    description: { // Camp de descripció
        type: String, // Tipus de dades: text
        default: '' // Buit per defecte
    }, // Tanquem descripció
    cost: { // Camp del cost
        type: Number, // Tipus de dades: número
        required: true, // Camp obligatori
        min: 0 // No pot ser negatiu
    }, // Tanquem cost
    hours_estimated: { // Camp d'hores previstes
        type: Number, // Tipus de dades: número
        required: true, // Camp obligatori
        min: 0 // No pot ser negatiu
    }, // Tanquem hores estimades
    hours_real: { // Camp d'hores reals
        type: Number, // Tipus de dades: número
        default: 0 // Comença a zero
    }, // Tanquem hores reals
    image: { // Camp de la imatge
        type: String, // Tipus de dades: text
        default: '' // Buit per defecte
    }, // Tanquem imatge
    completed: { // Camp de completat
        type: Boolean, // Tipus de dades: booleà
        default: false // Fals per defecte
    }, // Tanquem completat
    finished_at: { // Camp de data final
        type: Date, // Tipus de dades: data
        default: null // Nul per defecte
    }, // Tanquem data final
    createdAt: { // Camp de data de creació
        type: Date, // Tipus de dades: data
        default: Date.now // Data actual per defecte
    } // Tanquem dades de creació
}); // Tanquem l'esquema complet

// Middleware per la data de finalització
taskSchema.pre('save', function (next) { // Funció pre-guardat
    if (this.completed && !this.finished_at) { // Si s'ha acabat i no té data
        this.finished_at = new Date(); // Assignem el moment actual
    } // Tanquem condició
    next(); // Continuem el procés
}); // Tanquem el middleware

// Exportació del model
module.exports = mongoose.model('Task', taskSchema); // Exportem el model per usar-lo



