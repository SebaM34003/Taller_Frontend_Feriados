import { Card, CardContent, Chip, Typography } from '@mui/material';

function HolidayCard({ feriado }) {
  return (
    <Card className="h-100">
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {feriado.nombre}
        </Typography>

        <Typography color="text.secondary">
          Fecha: {feriado.fecha}
        </Typography>

        <div className="chips">
          <Chip label={feriado.tipo || 'General'} size="small" />
          {feriado.irrenunciable && (
            <Chip label="Irrenunciable" color="error" size="small" />
          )}
          {feriado.esFinDeSemanaLargo && (
            <Chip label="Fin de semana largo" color="success" size="small" />
          )}
        </div>

        <Typography sx={{ mt: 2 }}>
          {feriado.diasRestantes >= 0
            ? `Faltan ${feriado.diasRestantes} días`
            : 'Este feriado ya pasó'}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default HolidayCard;
