import { HolidayApiDto } from '../dto/holiday-api.dto';
import { HolidayClientDto } from '../dto/holiday-client.dto';

// Convierte una fecha YYYY-MM-DD a una fecha fácil de leer.
function formatearFecha(fecha: string): string {
  const partes = fecha.split('-');

  // Evitamos errores si la fecha no viene en el formato esperado.
  if (partes.length !== 3) {
    return fecha;
  }

  return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

// Calcula cuántos días faltan para el feriado.
function calcularDiasRestantes(fecha: string): number {
  const fechaFeriado = new Date(`${fecha}T00:00:00`);
  const hoy = new Date();

  // Quitamos las horas para comparar solamente los días.
  hoy.setHours(0, 0, 0, 0);

  const diferencia = fechaFeriado.getTime() - hoy.getTime();
  return Math.ceil(diferencia / (1000 * 60 * 60 * 24));
}

// Revisa si el feriado cae lunes o viernes.
function esFinDeSemanaLargo(fecha: string): boolean {
  const dia = new Date(`${fecha}T00:00:00`).getDay();

  // 1 representa lunes y 5 representa viernes.
  return dia === 1 || dia === 5;
}

// El Mapper transforma los datos externos al formato de nuestra aplicación.
export function mapearFeriado(feriado: HolidayApiDto): HolidayClientDto {
  return {
    fecha: formatearFecha(feriado.date),
    nombre: feriado.title,
    tipo: feriado.type,
    irrenunciable: Boolean(feriado.inalienable),
    diasRestantes: calcularDiasRestantes(feriado.date),
    esFinDeSemanaLargo: esFinDeSemanaLargo(feriado.date),
  };
}
