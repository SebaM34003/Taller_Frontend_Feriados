import { Module } from '@nestjs/common';
import { HolidaysModule } from './modules/holidays/holidays.module';

@Module({
  // Registramos el módulo encargado de los feriados.
  imports: [HolidaysModule],
})
export class AppModule {}
