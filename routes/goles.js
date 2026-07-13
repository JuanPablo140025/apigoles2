const express = require("express");
const router = express.Router();
 
// Importamos los datos desde el almacén
const goles = require("../data/registros");
 
// ─────────────────────────────────────────────
// TICKET 1 y 2 de la semana pasada — ya completados
 
router.get("/", (req, res) => {
  res.json(goles);
});
 
router.post("/", (req, res) => {
  const nuevoGol = req.body;
  goles.push(nuevoGol);
  res.status(201).json({ mensaje: "Gol registrado", gol: nuevoGol });
});
 
router.get("/seleccion/:nombre", (req, res) => {
  const nombre = req.params.nombre;
  const golesFiltrados = goles.filter(
    (gol) => gol.seleccion.toLowerCase() === nombre.toLowerCase()
  );
  res.json(golesFiltrados);
});
 
// ─────────────────────────────────────────────
// TICKET 1 — PUT /goles/:id (Corregir un gol existente)
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const posicion = goles.findIndex((gol) => gol.id === id);
 
  if (posicion === -1) {
    return res.status(404).json({ error: "Gol no encontrado" });
  }
 
  // Reemplazamos el gol combinando el ID original y los nuevos datos
  goles[posicion] = { id: id, ...req.body };
  res.json({ mensaje: "Gol corregido con éxito", gol: goles[posicion] });
});
 
// ─────────────────────────────────────────────
// TICKET 2 — DELETE /goles/:id (Anular un gol por VAR)
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const posicion = goles.findIndex((gol) => gol.id === id);
 
  if (posicion === -1) {
    return res.status(404).json({ error: "Gol no encontrado" });
  }
 
  const golEliminado = goles.splice(posicion, 1);
  res.json({ mensaje: "Gol anulado con éxito", gol: golEliminado[0] });
});
 
// ─────────────────────────────────────────────
// EXTRA 1 — GET /goles/ordenados (Goles ordenados por minuto)
router.get("/ordenados", (req, res) => {
  const copiaGoles = [...goles];
  copiaGoles.sort((a, b) => a.minuto - b.minuto);
  res.json(copiaGoles);
});
 
// ─────────────────────────────────────────────
//  EXTRA 2 — GET /goles/estadisticas (Estadísticas de goles)
router.get("/estadisticas", (req, res) => {
  const total = goles.length;
  const golMasTardio = goles.reduce((max, gol) => (gol.minuto > max ? gol.minuto : max), 0);
  res.json({ total, golMasTardio });
});
 
module.exports = router;