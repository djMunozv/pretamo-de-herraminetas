import axios from "axios";

const API_URL = "http://localhost:3000/api/ninos";

// Obtener todos los niños
export function getNinos() {
  return axios.get(API_URL);
}

// Crear un nuevo niño
export function createNino(data) {
  return axios.post(API_URL, data);
}

// Actualizar un niño
export function updateNino(id, data) {
  return axios.put(`${API_URL}/${id}`, data);
}

// Eliminar un niño
export function deleteNino(id) {
  return axios.delete(`${API_URL}/${id}`);
}