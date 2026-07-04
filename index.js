// Mencionando el modulo de express para nuestro proyecto
const express = require('express')

// creando nuestro objeto central (global) que se utilizara en nuestro proyecto (rutas, funciones, configuraciones)
const app = express()

// indicamos que nuestra api tiene un middleware (procesar datos en formato JSON)
app.use(express.json())

// simulando una base de datos de estudiantes
const estudiantes = [
    { id: 1, nombre: "Ana García", edad: 18, correo: "ana.garcia@email.com" },
    { id: 2, nombre: "Carlos López", edad: 17, correo: "carlos.lopez@email.com" },
    { id: 3, nombre: "María Pérez", edad: 18, correo: "maria.p@email.com" }
]

// por defecto el puerto de express 3000
// servidor = localhost:3000
app.listen(3000, () => {
    console.log("Hola, este es el servidor http://localhost:3000/")
})

// comando para ejecutar el servidor (archivo) -> node index.js

// creando enrutamiento para nuestra API

// creando la ruta principal (peticion HTTP: GET, POST, PUT, DELETE, PATCH)
/**
 * (primer parametro) req = request (se utiliza cuando necesitamos por ejemplo datos del usuario (body), headers, parametros)
 * (segundo parametro) res = response (lo que se devuelve al cliente)
 */

// Mi primer endpoint
app.get('/', (req, res) => {
    //codigo de la funcion
    res.send("Hola Mundo, Bienvenidos a mi API Estudiantes")
})

// ruta para obtener todos los estudiantes (segundo endpoint)
app.get('/estudiantes', (req, res) => {
    // codigo
    res.status(200).json(estudiantes)
})

// ruta para buscar un estudiante por ID(la ruta lleva el parametro(:))
app.get('/estudiantes/:estudianteId', (req, res) => {
 //Capturando el valor del parametro 
const id =Number(req.params.estudianteId);
 //Devolvemos el estudiante con el método find
const encontrar_estudiante = estudiantes.find(estudiante => estudiante.id === id);
//validar si un estudiante existe 
if(!encontrar_estudiante) {
    return res.status(404).json({message: "Estudiante no encontrado"})
}
//devolver el estudiante encontrado
res.status(200).json(encontrar_estudiante);
});

// ruta para crear un nuevo estudiante
app.post('/estudiantes', (req, res) => {
    // Cuerpo de datos para registrar al estudiante
    const { nombre, edad, correo } = req.body;

    // agregamos los datos al objeto (Corregido a nuevoEstudiante)
    const nuevoEstudiante = {
        id: estudiantes.length + 1,
        nombre,
        edad,
        correo
    };

    // agregamos el nuevo objeto al arreglo
    estudiantes.push(nuevoEstudiante);

    // enviamos la respuesta al cliente
    res.status(201).json({
        message: 'Estudiante creado correctamente',
        estudiante: nuevoEstudiante
    });
});
// ruta para actualizar un estudiante (correo
// ruta para actualizar un estudiante (correo)
app.put('/estudiantes/:id', (req, res) => {
    // 1. Obtenemos el id de la URL y lo convertimos a número
    const idBuscar = parseInt(req.params.id);
    
    // 2. Obtenemos el nuevo correo del cuerpo de la petición
    const { correo } = req.body;

    // 3. Buscamos el estudiante en el arreglo
    const estudiante = estudiantes.find(e => e.id === idBuscar);

    // Si no se encuentra el estudiante, respondemos con un error 404
    if (!estudiante) {
        return res.status(404).json({
            message: `No se encontró ningún estudiante con el ID ${idBuscar}`
        });
    }

    // 4. Si existe, actualizamos solo el campo correo
    estudiante.correo = correo;

    // 5. Enviamos la respuesta de éxito
    res.status(200).json({
        message: 'Correo del estudiante actualizado correctamente',
        estudiante: estudiante
    });
});
