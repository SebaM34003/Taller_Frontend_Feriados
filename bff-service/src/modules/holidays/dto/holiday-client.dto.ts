// Este DTO representa los datos limpios que recibirá React.
export interface HolidayClientDto {
  fecha: string;
  nombre: string;
  tipo: string;
  irrenunciable: boolean;
  diasRestantes: number;
  esFinDeSemanaLargo: boolean;
}
