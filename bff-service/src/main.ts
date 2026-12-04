import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function iniciarAplicacion() {
  // Creamos el servidor NestJS.
  const app = await NestFactory.create(AppModule);

  // Permitimos que React se comunique con este backend.
  app.enableCors();

  // Todas las rutas del backend comenzarán con /api.
  app.setGlobalPrefix('api');

  // El backend quedará disponible en el puerto 3000.
  await app.listen(3000);
  console.log('BFF funcionando en http://localhost:3000/api');
}

iniciarAplicacion();
