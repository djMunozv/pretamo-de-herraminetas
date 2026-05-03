const mongoose = require("mongoose");

const NinoSchema = new mongoose.Schema(
  {
    nombre: {//nombre
      type: String,
      required: true,
    },
    edad: {//tipo
      type: String,
      required: true,
    },
    acudiente: {//estado
      type: String,
      required: true,
    },
    nivel: {//disponibilidad
      type: String,
      required: true, 
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Nino", NinoSchema);
