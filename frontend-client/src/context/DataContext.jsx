import { createContext, useContext, useState } from 'react';
import { obtenerFeriados } from '../services/bffClient';

// Creamos el espacio donde compartiremos los datos.
const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [feriados, setFeriados] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const [usandoFallback, setUsandoFallback] = useState(false);

  // Esta función se puede usar desde cualquier componente.
  async function cargarFeriados() {
    setCargando(true);
    setError('');

    try {
      // Pedimos los datos al BFF.
      const resultado = await obtenerFeriados();

      setFeriados(resultado.feriados || []);
      setUsandoFallback(Boolean(resultado.usandoFallback));

      // Si el BFF tuvo que usar respaldo, mostramos un aviso.
      if (resultado.usandoFallback) {
        setError(resultado.mensaje || 'Se están mostrando datos de respaldo.');
      }
    } catch (errorPeticion) {
      // Este mensaje aparece si ni siquiera podemos contactar al BFF.
      setError('No se pudo conectar con el backend. Revisa que esté iniciado.');
    } finally {
      // Ocultamos el indicador de carga al terminar.
      setCargando(false);
    }
  }

  // Compartimos datos y funciones con el resto de la aplicación.
  const valor = {
    feriados,
    cargando,
    error,
    usandoFallback,
    cargarFeriados,
  };

  return <DataContext.Provider value={valor}>{children}</DataContext.Provider>;
}

// Hook sencillo para utilizar el contexto.
export function useData() {
  return useContext(DataContext);
}
