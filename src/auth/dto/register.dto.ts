// src/auth/dto/register.dto.ts
import {
  IsString,
  IsPhoneNumber,
  IsEnum,
  MinLength,
  MaxLength,
} from 'class-validator';
import { UserRole } from '../../user/entities/user.entity';

export class RegisterDto {
  @IsPhoneNumber('SN', {
    message:
      "Le numéro de téléphone n'est pas valide pour le Sénégal (ex: +2217XXXXXXXX).",
  }) // Spécifie 'SN' pour le Sénégal ou 'ZZ' pour générique
  phoneNumber: string;

  @IsString({ message: 'Le mot de passe doit être une chaîne de caractères.' })
  @MinLength(6, {
    message: 'Le mot de passe doit contenir au moins 6 caractères.',
  })
  @MaxLength(30, {
    message: 'Le mot de passe ne peut pas dépasser 30 caractères.',
  })
  password: string;

  @IsEnum(UserRole, {
    message:
      'Le rôle spécifié n\'est pas valide. Doit être "client_final" ou "professionnel_auto".',
  })
  role: UserRole; // Permet de spécifier le rôle lors de l'inscription
}
