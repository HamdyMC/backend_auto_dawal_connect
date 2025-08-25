// src/auth/dto/resend-otp.dto.ts
import { IsPhoneNumber } from 'class-validator';

export class ResendOtpDto {
  @IsPhoneNumber('SN', { message: 'Le numéro de téléphone n\'est pas valide.' })
  phoneNumber: string;
}