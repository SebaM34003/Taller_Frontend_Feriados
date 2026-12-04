import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

function NavigationBar() {
  return (
    <AppBar position="static">
      <Toolbar className="container">
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Feriados de Chile
        </Typography>

        {/* Los botones permiten cambiar entre las rutas. */}
        <Box>
          <Button color="inherit" component={Link} to="/">Inicio</Button>
          <Button color="inherit" component={Link} to="/implementacion">
            Implementación
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default NavigationBar;
