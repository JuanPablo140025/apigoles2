const express = require("express");
const router = express.Router();
 
// Importamos los datos desde data/tarjetasData.js
const tarjetas = require("../data/tarjetasData");
 
// ─────────────────────────────────────────────
// TICKET 1 — POST /tarjetas (Registrar una tarjeta nueva)
router.post("/", (req, res) => {
  const nuevaTarjeta = req.body;
  tarjetas.push(nuevaTarjeta);
  res.status(201).json({ mensaje: "Tarjeta registrada", tarjeta: nuevaTarjeta });
});
 
// ─────────────────────────────────────────────
// TICKET 2 — GET /tarjetas (Devolver todas las tarjetas)
router.get("/", (req, res) => {
  res.json(tarjetas);
});
 
// ─────────────────────────────────────────────
// TICKET 3 — GET /tarjetas/:id (Devolver una tarjeta por su id)
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const tarjetaEncontrada = tarjetas.find((t) => t.id === id);
  
  if (!tarjetaEncontrada) {
    return res.status(404).json({ error: "Tarjeta no encontrada" });
  }
  res.json(tarjetaEncontrada);
});
 
// ─────────────────────────────────────────────
// TICKET 4 — PUT /tarjetas/:id (Reemplazar/Corregir una tarjeta)
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const posicion = tarjetas.findIndex((t) => t.id === id);
 
  if (posicion === -1) {
    return res.status(404).json({ error: "Tarjeta no encontrada" });
  }
 
  tarjetas[posicion] = { id: id, ...req.body };
  res.json({ mensaje: "Tarjeta corregida con éxito", tarjeta: tarjetas[posicion] });
});
 
// ─────────────────────────────────────────────
// TICKET 5 — DELETE /tarjetas/:id (Eliminar/Anular una tarjeta)
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const posicion = tarjetas.findIndex((t) => t.id === id);
 
  if (posicion === -1) {
    return res.status(404).json({ error: "Tarjeta no encontrada" });
  }
 
  const tarjetaEliminada = tarjetas.splice(posicion, 1);
  res.json({ mensaje: "Tarjeta anulada con éxito", tarjeta: tarjetaEliminada[0] });
});
 
// ─────────────────────────────────────────────
// 🔥 BONUS — GET /tarjetas/tipo/:tipo (Filtrar por amarilla o roja)
router.get("/tipo/:tipo", (req, res) => {
  const tipoRecibido = req.params.tipo.toLowerCase();
  const filtradas = tarjetas.filter((t) => t.tipo.toLowerCase() === tipoRecibido);
  res.json(filtradas);
});
 
module.exports = router;