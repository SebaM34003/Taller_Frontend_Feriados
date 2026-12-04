import { Controller, Get } from '@nestjs/common';
import { HolidaysService } from './holidays.service';

@Controller('feriados')
export class HolidaysController {
  constructor(private readonly holidaysService: HolidaysService) {}

  // GET /api/feriados entrega la lista procesada de feriados.
  @Get()
  obtenerFeriados() {
    return this.holidaysService.obtenerFeriados();
  }
}
