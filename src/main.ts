import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configuration de Swagger (OpenAPI)
  const config = new DocumentBuilder()
    .setTitle('API Partenaire VTC')
    .setDescription(
      "Documentation de l'API pour la gestion des partenaires VTC",
    )
    .setVersion('1.0')
    .addTag(
      'auth',
      "Endpoints pour l'authentification, l'inscription et la gestion des comptes.",
    )
    .addTag('users', 'Endpoints pour la gestion des utilisateurs.')
    // Si vous prévoyez d'utiliser l'authentification par token
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        in: 'header',
      },
      'access-token',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  // Configuration globale des pipes de validation
  app.useGlobalPipes(new ValidationPipe());

  await app.listen(3000);
}
bootstrap();
