const express = require('express');
const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Endpoint /test
app.get('/test', (req, res) => {
  res.status(200).json({ mensaje: 'ok' });
});

// Solo iniciar el servidor si no estamos en modo test
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
  });
}

// Exportar la app para las pruebas
module.exports = app;
