const express = require("express");
const router = express.Router();
const Nino = require("../models/Nino");

// -----------------------------------------------------
// GET — Obtener todos los niños
// -----------------------------------------------------
router.get("/", async (req, res) => {
  try {
    const lista = await Nino.find();
    res.json(lista);
  } catch (error) {
    res.status(500).json({ error: "Error obteniendo los niños" });
  }
});

// -----------------------------------------------------
// POST — Crear un niño nuevo
// -----------------------------------------------------
router.post("/", async (req, res) => {
  try {
    const nuevo = new Nino(req.body);
    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(400).json({ error: "Error creando el niño" });
  }
});

// -----------------------------------------------------
// PUT — Actualizar un niño por ID
// -----------------------------------------------------
router.put("/:id", async (req, res) => {
  try {
    const actualizado = await Nino.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // retorna el documento ya actualizado
    );

    if (!actualizado) {
      return res.status(404).json({ error: "Niño no encontrado" });
    }

    res.json(actualizado);
  } catch (error) {
    res.status(400).json({ error: "Error actualizando el niño" });
  }
});

// -----------------------------------------------------
// DELETE — Eliminar un niño por ID
// -----------------------------------------------------
router.delete("/:id", async (req, res) => {
  try {
    const eliminado = await Nino.findByIdAndDelete(req.params.id);

    if (!eliminado) {
      return res.status(404).json({ error: "Niño no encontrado" });
    }

    res.json({ mensaje: "Niño eliminado correctamente" });
  } catch (error) {
    res.status(400).json({ error: "Error eliminado el niño" });
  }
});

module.exports = router;
