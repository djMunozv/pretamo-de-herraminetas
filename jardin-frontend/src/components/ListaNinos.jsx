import { deleteNino, updateNino } from "../services/api";

export default function ListaNinos({ data = [], onDeleted }) {
  const eliminar = async (id) => {
    await deleteNino(id);
    if (onDeleted) onDeleted();
  };

  const editar = async (item) => {
    const nombre = prompt("Nuevo nombre:", item.nombre);
    const edad = prompt("Nuevo tipo:", item.edad);
    const acudiente = prompt("Nuevo estado:", item.acudiente);
    const nivel = prompt("Nueva disponibilidad:", item.nivel);

    if (!nombre || !edad || !acudiente || !nivel) return;

    await updateNino(item._id, {
      nombre,
      edad,
      acudiente,
      nivel,
    });

    if (onDeleted) onDeleted();
  };

  return (
    <div>
      <h2 className="mb-4">Lista de herramientas</h2>

      {data.map((n) => (
        <div
          key={n._id}
          className="d-flex justify-content-between align-items-center bg-white p-3 rounded shadow-sm mb-3"
        >
          <div>
            <strong>{n.nombre}</strong><br />
            Tipo: {n.edad} | Estado: {n.acudiente} | {n.nivel}
          </div>

          <div className="d-flex gap-2">
            <button
              className="btn btn-warning btn-sm"
              onClick={() => editar(n)}
            >
              Editar
            </button>

            <button
              className="btn btn-danger btn-sm"
              onClick={() => eliminar(n._id)}
            >
              Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}