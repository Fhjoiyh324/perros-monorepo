const { Schema, model } = require("mongoose");

const contactoSchema = new Schema(
  {
    nombre: { type: String, required: true, trim: true },
    correo: { type: String, required: true, trim: true },
    telefono: { type: String, trim: true },
    asunto: { type: String, required: true, trim: true },
    mensaje: { type: String, required: true, trim: true },
    // Por si quieres revisar los mensajes luego
    estado: {
      type: String,
      enum: ["nuevo", "revisado"],
      default: "nuevo",
    },
  },
  {
    timestamps: true, // createdAt y updatedAt
    collection: "formularios_contacto", // nombre de la colección en Mongo
  }
);

module.exports = model("Contacto", contactoSchema);
