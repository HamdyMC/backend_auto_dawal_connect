// src/auth/auth.module.ts
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UserModule } from '../user/user.module'; // AJOUTÉ : Importation de UserModule pour obtenir UserService

@Module({
  imports: [
    // Nous n'avons plus besoin de MongooseModule ici.
    // L'injection de MongooseModule.forFeature a été remplacée par UserModule,
    // qui s'occupe maintenant de fournir l'accès aux données utilisateur via TypeORM.

    // Le UserModule est importé pour que le AuthService puisse utiliser le UserService.
    UserModule,

    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET')!, // Correction de l'erreur string | undefined
        signOptions: { expiresIn: '1d' },
      }),
      inject: [ConfigService],
    }),
    ConfigModule,
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    // UserService n'a pas besoin d'être listé ici si il est déjà exporté par UserModule
  ],
})
export class AuthModule {}
