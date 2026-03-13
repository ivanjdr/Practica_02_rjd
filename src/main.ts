import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. Habilitar CORS (Crucial para que Java se conecte sin bloqueos)
  app.enableCors();

  // 2. Configurar el puerto para Render.com
  // Render asigna un puerto dinámico mediante la variable de entorno PORT
  await app.listen(process.env.PORT || 3000);
  
  console.log(`Servidor corriendo en: ${await app.getUrl()}`);
}
bootstrap();