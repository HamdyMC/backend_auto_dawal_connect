// src/auth/auth.controller.ts
import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
// import { ResendOtpDto } from './dto/resend-otp.dto';

@Controller('auth') // Tous les endpoints de ce contrôleur seront préfixés par /auth
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register') // Gère les requêtes POST vers /auth/register
  @HttpCode(HttpStatus.CREATED) // Retourne un statut 201 Created en cas de succès
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login') // Gère les requêtes POST vers /auth/login
  @HttpCode(HttpStatus.OK) // Retourne un statut 200 OK en cas de succès
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Post('verify-otp') // Gère les requêtes POST vers /auth/verify-otp
  @HttpCode(HttpStatus.OK)
  async verifyOtp(@Body() verifyOtpDto: VerifyOtpDto) {
    return this.authService.verifyOtp(verifyOtpDto);
  }

  // @Post('resend-otp') // Gère les requêtes POST vers /auth/resend-otp
  // @HttpCode(HttpStatus.OK)
  // async resendOtp(@Body() resendOtpDto: ResendOtpDto) {
  //   return this.authService.resendOtp(resendOtpDto);
  // }
}
