// config/db.js

// Carregar variables d'entorn
require('dotenv').config();

// Importar llibreria necessària
const mongoose = require('mongoose'); // Llibreria per connectar amb MongoDB

// Funció per connectar amb MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('✅ Connexió a MongoDB establerta correctament!');
    } catch (err) {
        console.error('❌ Error connectant a MongoDB:', err.message);
        process.exit(1); // Atura el servidor si falla la connexió
    }
};

// Exportar la funció
module.exports = connectDB;
