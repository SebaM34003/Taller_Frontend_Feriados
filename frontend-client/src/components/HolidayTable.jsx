import {
  Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip
} from '@mui/material';

function HolidayTable({ feriados }) {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell><b>Feriado</b></TableCell>
            <TableCell><b>Fecha</b></TableCell>
            <TableCell><b>Tipo</b></TableCell>
            <TableCell><b>Condición</b></TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {feriados.map((feriado, indice) => (
            <TableRow key={`${feriado.fecha}-${indice}`}>
              <TableCell>{feriado.nombre}</TableCell>
              <TableCell>{feriado.fecha}</TableCell>
              <TableCell>{feriado.tipo}</TableCell>
              <TableCell>
                {feriado.irrenunciable
                  ? <Chip label="Irrenunciable" color="error" size="small" />
                  : <Chip label="Normal" size="small" />}
              </TableCell>
            </TableRow>
          ))}

          {/* Mensaje para cuando la lista está vacía. */}
          {feriados.length === 0 && (
            <TableRow>
              <TableCell colSpan={4} align="center">
                No hay feriados para mostrar.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default HolidayTable;
