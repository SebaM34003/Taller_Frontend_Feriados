import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { HolidayApiDto } from './dto/holiday-api.dto';
import { mapearFeriado } from './mapper/holiday.mapper';

@Injectable()
export class HolidaysService {
  private readonly logger = new Logger(HolidaysService.name);

  // Dirección de la API pública indicada en la pauta.
  private readonly urlApi = 'https://api.boostr.cl/holidays.json';

  async obtenerFeriados() {
    try {
      // Consultamos la API externa desde el backend, nunca desde React.
      const respuesta = await axios.get(this.urlApi, { timeout: 8000 });

      // Algunas APIs entregan el arreglo directamente y otras lo incluyen en data.
      const datos = Array.isArray(respuesta.data)
        ? respuesta.data
        : Array.isArray(respuesta.data?.data)
          ? respuesta.data.data
          : [];

      // Transformamos cada feriado al DTO que entiende el frontend.
      const feriados = (datos as HolidayApiDto[]).map(mapearFeriado);

      // Enviamos primero los feriados próximos.
      feriados.sort((a, b) => a.diasRestantes - b.diasRestantes);

      return {
        correcto: true,
        origen: 'API pública Boostr',
        cantidad: feriados.length,
        usandoFallback: false,
        feriados,
      };
    } catch (error) {
      // Registramos el problema sin detener el servidor.
      this.logger.warn('No fue posible consultar la API externa. Se usará fallback.');

      // Datos de respaldo para que la aplicación siga mostrando una respuesta.
      return {
        correcto: false,
        origen: 'Datos de respaldo',
        cantidad: 0,
        usandoFallback: true,
        mensaje: 'La API externa no está disponible. Intenta actualizar más tarde.',
        feriados: [],
      };
    }
  }
}
