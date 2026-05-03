import { useState } from "react";
import { createNino } from "../services/api";

export default function FormularioNinos({ onCreated }) {
  const [form, setForm] = useState({
    nombre: "",
    edad: "",
    acudiente: "",
    nivel: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createNino(form);

      alert("Herramienta registrada correctamente");

      setForm({
        nombre: "",
        edad: "",
        acudiente: "",
        nivel: "",
      });

      if (onCreated) onCreated();
    } catch (error) {
      alert("Error registrando herramienta");
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="mb-4 text-primary">Registrar herramienta</h3>

      <div className="row g-3">
        <div className="col-md-6">
          <input
            type="text"
            name="nombre"
            className="form-control"
            placeholder="Nombre herramienta"
            value={form.nombre}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-6">
          <input
            type="text"
            name="edad"
            className="form-control"
            placeholder="Tipo"
            value={form.edad}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-6">
          <input
            type="text"
            name="acudiente"
            className="form-control"
            placeholder="Estado"
            value={form.acudiente}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-6">
          <input
            type="text"
            name="nivel"
            className="form-control"
            placeholder="Disponibilidad"
            value={form.nivel}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-12">
          <button type="submit" className="btn btn-primary w-100">
            Guardar herramienta
          </button>
        </div>
      </div>
    </form>
  );
}