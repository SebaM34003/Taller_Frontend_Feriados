import axios from 'axios';

// React solamente se comunica con nuestro BFF.
const direccionBff = 'http://localhost:3000/api';

// Esta función solicita los feriados al backend.
export async function obtenerFeriados() {
  const respuesta = await axios.get(`${direccionBff}/feriados`);
  return respuesta.data;
}
