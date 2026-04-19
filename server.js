const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public')); 

// IMPORTAR LAS RUTAS
const usersRoutes = require('./routes/users.routes');
const doctorRoutes = require('./routes/doctor.routes');
const contentRoutes = require('./routes/content.routes');
const interactionRoutes = require('./routes/interaction.routes');

//DEFINIR LOS PUNTOS DE ACCESO (ENDPOINTS)
//conecta una URL con su archivo de rutas correspondiente
app.use('/users', usersRoutes); //usuarios
app.use('/doctors', doctorRoutes);//registrar y ver doctores
app.use('/content', contentRoutes);//contenido médico
app.use('/interaction', interactionRoutes);//citas o interacciones



const PORT = 5000;
app.listen(PORT, () => {
  console.log('==============================================');
  console.log(`  Servidor corriendo en: http://localhost:${PORT}`);
  console.log('  Presiona Ctrl + C para detener el proceso');
  console.log('==============================================');
});