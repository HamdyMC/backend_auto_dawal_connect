// src/auth/auth.service.ts
import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  ConflictException,
  Logger,
  InternalServerErrorException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../user/entities/user.entity'; // Utilisation de l'entité TypeORM
import { UserService } from '../user/user.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { ResendOtpDto } from './dto/resend-otp.dto';

// Si vous aviez commenté WhatsappService pour la désactivation temporaire, gardez-le ainsi
// import { WhatsappService } from '../common/whatsapp/whatsapp.service';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private userService: UserService,
    private jwtService: JwtService,
    // Gardez-le commenté si vous n'avez pas encore les clés Ultramsg
    // private whatsappService: WhatsappService,
  ) {}

  /**
   * Gère l'inscription d'un nouvel utilisateur.
   */
  async register(
    registerDto: RegisterDto,
  ): Promise<{ message: string; phoneNumber: string }> {
    const { phoneNumber, password, role } = registerDto;

    const existingUser: User | null =
      await this.userService.findByPhoneNumber(phoneNumber);
    if (existingUser) {
      if (existingUser.isVerified) {
        throw new ConflictException(
          'Un compte avec ce numéro de téléphone existe déjà et est vérifié.',
        );
      } else {
        this.logger.warn(
          `Tentative d'inscription avec un numéro non vérifié existant: ${phoneNumber}. Renvoi de l'OTP.`,
        );
        const result = await this.sendOtpForUser(existingUser);
        return { message: result.message, phoneNumber: result.phoneNumber };
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = this.generateOtp();
    const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);

    const newUser = await this.userService.create({
      phoneNumber,
      password: hashedPassword,
      role,
      otp,
      otpExpiresAt,
      isVerified: false,
    });

    this.logger.warn(
      `OTP pour ${phoneNumber}: ${otp} (Ce message ne doit PAS apparaître en production!)`,
    );

    return {
      message:
        'Inscription réussie. Un code OTP a été généré et est affiché dans les logs du serveur pour vérification.',
      phoneNumber: newUser.phoneNumber,
    };
  }

  /**
   * Gère la connexion d'un utilisateur.
   */
  async login(loginDto: LoginDto): Promise<{
    accessToken: string;
    user: {
      id: string;
      phoneNumber: string;
      role: UserRole;
      isVerified: boolean;
    };
  }> {
    const { phoneNumber, password } = loginDto;
    const user: User | null =
      await this.userService.findByPhoneNumber(phoneNumber);

    if (!user) {
      throw new UnauthorizedException(
        'Numéro de téléphone ou mot de passe incorrect.',
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException(
        'Numéro de téléphone ou mot de passe incorrect.',
      );
    }

    if (!user.isVerified) {
      await this.sendOtpForUser(user);
      throw new UnauthorizedException(
        "Votre compte n'est pas vérifié. Un nouveau code de vérification a été généré et est affiché dans les logs du serveur pour validation.",
      );
    }

    const payload = {
      sub: user.id,
      phoneNumber: user.phoneNumber,
      role: user.role,
    };
    const accessToken = this.jwtService.sign(payload);

    return {
      accessToken,
      user: {
        id: user.id,
        phoneNumber: user.phoneNumber,
        role: user.role,
        isVerified: user.isVerified,
      },
    };
  }

  /**
   * Vérifie le code OTP.
   */
  async verifyOtp(
    verifyOtpDto: VerifyOtpDto,
  ): Promise<{ accessToken: string; message: string }> {
    const { phoneNumber, otp } = verifyOtpDto;
    const user: User | null =
      await this.userService.findByPhoneNumber(phoneNumber);

    if (!user) {
      throw new BadRequestException('Numéro de téléphone introuvable.');
    }
    if (user.isVerified) {
      throw new BadRequestException('Ce compte est déjà vérifié.');
    }

    if (user.otp !== otp) {
      throw new BadRequestException('Code de vérification incorrect.');
    }
    if (!user.otpExpiresAt || user.otpExpiresAt < new Date()) {
      throw new BadRequestException(
        'Code de vérification expiré. Veuillez en redemander un nouveau.',
      );
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpiresAt = undefined;

    // Utilisation de la méthode update du UserService
    await this.userService.update(user.id, {
      isVerified: true,
      otp: undefined,
      otpExpiresAt: undefined,
    });

    const payload = {
      sub: user.id,
      phoneNumber: user.phoneNumber,
      role: user.role,
    };
    const accessToken = this.jwtService.sign(payload);

    return { accessToken, message: 'Votre compte a été vérifié avec succès.' };
  }

  /**
   * Permet de redemander un code OTP.
   */
  async resendOtp(resendOtpDto: ResendOtpDto): Promise<{ message: string }> {
    const { phoneNumber } = resendOtpDto;
    const user: User | null =
      await this.userService.findByPhoneNumber(phoneNumber);

    if (!user) {
      throw new BadRequestException('Numéro de téléphone introuvable.');
    }
    if (user.isVerified) {
      throw new BadRequestException('Ce compte est déjà vérifié.');
    }

    return this.sendOtpForUser(user);
  }

  // Fonctions utilitaires
  private generateOtp(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  private async sendOtpForUser(
    user: User,
  ): Promise<{ message: string; phoneNumber: string }> {
    const otp = this.generateOtp();
    const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);

    user.otp = otp;
    user.otpExpiresAt = otpExpiresAt;

    // Utilisation de la méthode update du UserService
    await this.userService.update(user.id, { otp, otpExpiresAt });

    this.logger.warn(
      `OTP pour ${user.phoneNumber}: ${otp} (Ce message ne doit PAS apparaître en production!)`,
    );

    return {
      message:
        'Un nouveau code de vérification a été généré et est affiché dans les logs du serveur.',
      phoneNumber: user.phoneNumber,
    };
  }
}
