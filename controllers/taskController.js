const Task = require('../models/Task'); // Importem el model de dades de les tasques

// Funció per crear una nova tasca
exports.createTask = async (req, res) => { // Iniciem la funció per crear una tasca
    try { // Començem el bloc de seguretat
        const { title, description, cost, hours_estimated, hours_real, image, completed } = req.body; // Llegim dades de la petició

        // Configuració de la nova tasca
        const task = new Task({ // Creem l'objecte tasca
            title, // Assignem el títol
            description, // Assignem la descripció
            cost, // Assignem el cost
            hours_estimated, // Assignem hores previstes
            hours_real, // Assignem hores reals
            image, // Assignem la imatge
            completed, // Assignem si està llesta
            finished_at: completed ? new Date() : null // Posem data final si està feta
        }); // Tanquem la definició de l'objecte

        // Guardat a la base de dades
        const savedTask = await task.save(); // Guardem i esperem resultat
        res.status(201).json(savedTask); // Enviem la tasca guardada amb èxit
    } catch (error) { // Capturem qualsevol error
        res.status(400).json({ error: error.message }); // Enviem l'error i el codi 400
    } // Tanquem el catch
}; // Tanquem la funció createTask

// Funció per obtenir totes les tasques
exports.getTasks = async (req, res) => { // Iniciem funció per llistar tasques
    try { // Bloc per gestionar errors
        const tasks = await Task.find(); // Busquem totes les tasques a la BD
        res.status(200).json(tasks); // Enviem la llista de tasques trobades
    } catch (error) { // Si hi ha un problema en la cerca
        res.status(500).json({ error: error.message }); // Enviem error de servidor
    } // Tanquem el catch
}; // Tanquem llistar tasques

// Funció per cercar una tasca per ID
exports.getTaskById = async (req, res) => { // Iniciem cerca individual
    try { // Bloc de seguretat
        const task = await Task.findById(req.params.id); // Cerquem l'ID que ve a la URL
        if (!task) return res.status(404).json({ message: 'Tasca no trobada' }); // Error si no existeix
        res.status(200).json(task); // Enviem la tasca trobada
    } catch (error) { // Si l'ID no és vàlid o falla la BD
        res.status(500).json({ error: error.message }); // Enviem l'error de servidor
    } // Tanquem el catch
}; // Tanquem cerca per ID

// Funció per modificar una tasca
exports.updateTask = async (req, res) => { // Iniciem la modificació
    try { // Bloc de seguretat
        const data = req.body; // Agafem les noves dades

        // Comprovació d'estat completat
        if (data.completed) { // Si ens diuen que està acabada
            data.finished_at = new Date(); // Posem la data del moment actual
        } // Tanquem l'if

        // Aplicació dels canvis
        const updatedTask = await Task.findByIdAndUpdate(req.params.id, data, { new: true }); // Actualitzem i obtenim el nou resultat

        if (!updatedTask) return res.status(404).json({ message: 'Tasca no trobada' }); // Error si no hi ha res a actualitzar
        res.status(200).json(updatedTask); // Enviem la tasca modificada
    } catch (error) { // Si les dades són incorrectes
        res.status(400).json({ error: error.message }); // Responem amb error de dades
    } // Tanquem el catch
}; // Tanquem modificació

// Funció per esborrar una tasca
exports.deleteTask = async (req, res) => { // Iniciem eliminació
    try { // Bloc de seguretat
        const deletedTask = await Task.findByIdAndDelete(req.params.id); // Esborrem la tasca per ID
        if (!deletedTask) return res.status(404).json({ message: 'Tasca no trobada' }); // Error si no existia
        res.status(200).json({ message: 'Tasca eliminada correctament' }); // Confirmem l'eliminació
    } catch (error) { // Error de connexió o format ID
        res.status(500).json({ error: error.message }); // Enviem error de servidor
    } // Tanquem el catch
}; // Tanquem eliminació


