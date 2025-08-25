/* eslint-disable prettier/prettier */
// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // CHANGÉ : Importation TypeORM
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { User } from './user/entities/user.entity'; // AJOUTÉ : Importation de l'entité User

// Importez vos autres modules ici au fur et à mesure
// import { VehicleModule } from './vehicle/vehicle.module';
// ...

@Module({
  imports: [
    // Configuration du module de configuration pour charger les variables d'environnement
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    // NOUVEAU bloc de connexion pour MySQL avec TypeORM
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql', // REMPLACÉ : configService.get<any>('DATABASE_TYPE') par 'mysql' en dur
        host: configService.get<string>('DATABASE_HOST')!,
        port: parseInt(configService.get<string>('DATABASE_PORT')!, 10),
        username: configService.get<string>('DATABASE_USERNAME')!,
        password: configService.get<string>('DATABASE_PASSWORD')!,
        database: configService.get<string>('DATABASE_NAME')!,
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true,
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    UserModule,
    // Ajoutez vos autres modules ici au fur et à mesure que vous les développez
    // ...
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }