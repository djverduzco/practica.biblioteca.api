const express = require('express');
const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');
const librosRoutes = require('./routes/libros.routes');
const prestamosRoutes = require('./routes/prestamos.routes');

const app = express();

app.use(express.json());
app.use(logger);

app.use('/api/libros', librosRoutes);
app.use('/api/prestamos', prestamosRoutes);

app.use((req, res) => res.status(404).json({ error: 'Ruta no encontrada' }));
app.use(errorHandler);

module.exports = app;
