const Prestamo = require('../models/prestamos.model');
const Libro = require('../models/libros.model');
const HttpError = require('../utils/httpError');

exports.listar = (req, res) => res.json(Prestamo.todos());

exports.crear = (req, res) => {
  const { libro_id, nombre_usuario } = req.body || {};

  // TODO 1: datos obligatorios
  if (!libro_id || !nombre_usuario) {
    throw new HttpError(400, 'libro_id y nombre_usuario son obligatorios');
  }

  // TODO 2: el libro debe existir
  const libro = Libro.porId(libro_id);
  if (!libro) throw new HttpError(404, 'Libro no encontrado');

  // TODO 3: el libro debe estar disponible
  if (libro.disponible === 0) throw new HttpError(409, 'El libro no esta disponible');

  // TODO 4: registra el prestamo (transaccion: inserta y marca el libro como no disponible)
  res.status(201).json(Prestamo.prestar(libro.id, nombre_usuario));
};

exports.devolver = (req, res) => {
  // TODO 5: el prestamo debe existir
  const prestamo = Prestamo.porId(req.params.id);
  if (!prestamo) throw new HttpError(404, 'Prestamo no encontrado');

  // TODO 6: no se puede devolver dos veces
  if (prestamo.fecha_devolucion) throw new HttpError(409, 'El prestamo ya fue devuelto');

  // TODO 7: registra la devolucion (transaccion: fecha_devolucion y libro disponible)
  res.json(Prestamo.devolver(prestamo.id, prestamo.libro_id));
};
