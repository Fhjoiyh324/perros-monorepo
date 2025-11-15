//backend/formularios_contacto/contacto.controller.js
const Contacto = require("./contacto.model");

// POST /api/contactos
async function crearContacto(req, res) {
  try {
    const { nombre, correo, telefono, asunto, mensaje } = req.body;

    if (!nombre || !correo || !asunto || !mensaje) {
      return res.status(400).json({ error: "Faltan campos obligatorios" });
    }

    const nuevo = await Contacto.create({
      nombre,
      correo,
      telefono,
      asunto,
      mensaje,
    });

    res.status(201).json(nuevo);
  } catch (error) {
    console.error("Error al crear contacto:", error);
    res.status(500).json({ error: "Error en el servidor" });
  }
}

// GET /api/contactos
async function listarContactos(req, res) {
  try {
    const contactos = await Contacto.find().sort({ createdAt: -1 });
    res.json(contactos);
  } catch (error) {
    console.error("Error al listar contactos:", error);
    res.status(500).json({ error: "Error en el servidor" });
  }
}

module.exports = {
  crearContacto,
  listarContactos,
};
