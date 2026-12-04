import { Module } from '@nestjs/common';
import { HolidaysController } from './holidays.controller';
import { HolidaysService } from './holidays.service';

@Module({
  // Controller recibe las peticiones y Service obtiene los datos.
  controllers: [HolidaysController],
  providers: [HolidaysService],
})
export class HolidaysModule {}
