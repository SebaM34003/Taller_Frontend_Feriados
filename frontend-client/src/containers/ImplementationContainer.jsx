import { useEffect } from 'react';
import {
  Alert, Button, CircularProgress, Typography, Paper
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useData } from '../context/DataContext';
import HolidayCard from '../components/HolidayCard';
import HolidayTable from '../components/HolidayTable';

function ImplementationContainer() {
  // Obtenemos los datos y funciones compartidos por el Provider.
  const { feriados, cargando, error, cargarFeriados } = useData();

  // Consultamos los datos al entrar por primera vez a esta página.
  useEffect(() => {
    cargarFeriados();
  }, []);

  return (
    <main className="container page">
      <div className="title-line">
        <div>
          <Typography variant="h4" gutterBottom>
            Implementación
          </Typography>
          <Typography color="text.secondary">
            Información de feriados procesada por el BFF.
          </Typography>
        </div>

        {/* El botón vuelve a consultar la información. */}
        <Button
          variant="contained"
          onClick={cargarFeriados}
          disabled={cargando}
          startIcon={<RefreshIcon />}
        >
          Actualizar
        </Button>
      </div>

      {/* Mostramos el aviso de error o de datos de respaldo. */}
      {error && <Alert severity="warning" sx={{ my: 2 }}>{error}</Alert>}

      {/* Indicador visual mientras esperamos al backend. */}
      {cargando && (
        <Paper className="loading">
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Cargando feriados...</Typography>
        </Paper>
      )}

      {!cargando && (
        <>
          <Typography variant="h5" sx={{ mt: 3, mb: 2 }}>
            Vista de tarjetas
          </Typography>

          <div className="row">
            {feriados.slice(0, 6).map((feriado, indice) => (
              <div className="col-12 col-md-6 col-lg-4 mb-3" key={`${feriado.fecha}-${indice}`}>
                <HolidayCard feriado={feriado} />
              </div>
            ))}
          </div>

          <Typography variant="h5" sx={{ mt: 3, mb: 2 }}>
            Tabla de feriados
          </Typography>

          <HolidayTable feriados={feriados} />
        </>
      )}
    </main>
  );
}

export default ImplementationContainer;
