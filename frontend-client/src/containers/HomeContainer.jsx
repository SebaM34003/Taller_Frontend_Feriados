import { Card, CardContent, Avatar, Chip, Typography } from '@mui/material';

function HomeContainer() {
  return (
    <main className="container page">
      <Typography variant="h4" gutterBottom>
        Bienvenido al proyecto
      </Typography>

      <Typography paragraph>
        Esta aplicación permite consultar los feriados nacionales de Chile.
        Los datos se obtienen desde una API pública y pasan por un backend BFF
        que los ordena y adapta antes de entregarlos a React.
      </Typography>

      <Card className="info-card">
        <CardContent>
          <Typography variant="h6">API utilizada</Typography>
          <Typography>
            Boostr API - https://api.boostr.cl/holidays.json
          </Typography>
          <Chip label="API pública de Chile" color="primary" sx={{ mt: 2 }} />
        </CardContent>
      </Card>

      <Typography variant="h5" sx={{ mt: 4, mb: 2 }}>
        Integrante del equipo
      </Typography>

      {/* Se muestra solamente un integrante. */}
      <div className="row">
        <div className="col-12 col-md-6">
          <Card className="info-card">
            <CardContent className="member">
              <Avatar>1</Avatar>
              <div>
                <Typography variant="h6">sebastian miranda</Typography>
                <Typography color="text.secondary">Rol USM: 19941187-k</Typography>
                <Typography color="text.secondary">Correo: sebastian.mirandat@sansano.usm.cl</Typography>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
        © 2026 Taller Frontend. Todos los derechos reservados.
      </Typography>
    </main>
  );
}

export default HomeContainer;
