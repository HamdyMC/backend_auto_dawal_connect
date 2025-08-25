// src/auth/dto/login.dto.ts
import { IsString, IsPhoneNumber } from 'class-validator';

export class LoginDto {
  @IsPhoneNumber('SN', { message: 'Le numéro de téléphone n\'est pas valide.' })
  phoneNumber: string;

  @IsString({ message: 'Le mot de passe doit être une chaîne de caractères.' })
  password: string;
}