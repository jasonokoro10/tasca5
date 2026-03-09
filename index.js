const app = require('./app'); // Importem la configuració de l'aplicació Express des d'app.js
const dotenv = require('dotenv'); // Importem dotenv per gestionar les claus i config des del fitxer .env
const connectDB = require('./config/db'); // Importem la nostra funció de connexió a la base de dades

dotenv.config(); // Carreguem les variables d'entorn definides al fitxer .env

connectDB(); // Cridem la funció per connectar-nos a MongoDB Atlas o local

const PORT = process.env.PORT || 3000; // Determinem el port de treball (de l'entorn o per defecte el 3000)

// Iniciem el servidor perquè escolti les peticions a la xarxa
app.listen(PORT, () => { // Passem el port i una funció de callback
    console.log(`🌍 Servidor funcionant a http://localhost:${PORT}`); // Informem per consola que el servidor està actiu
});
