const express = require("express");
const router = express.Router();
const {
  crearContacto,
  listarContactos,
} = require("./contacto.controller");

// POST /api/contactos  -> guardar formulario
router.post("/", crearContacto);

// GET /api/contactos   -> ver todos los formularios
router.get("/", listarContactos);

module.exports = router;
