// src/auth/dto/verify-otp.dto.ts
import { IsString, IsPhoneNumber, Length } from 'class-validator';

export class VerifyOtpDto {
  @IsPhoneNumber('SN', { message: 'Le numéro de téléphone n\'est pas valide.' })
  phoneNumber: string;

  @IsString({ message: 'Le code OTP doit être une chaîne de caractères.' })
  @Length(6, 6, { message: 'Le code OTP doit être composé de 6 chiffres.' }) // Assure que l'OTP est de 6 caractères
  otp: string;
}