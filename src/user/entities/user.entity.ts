// src/user/entities/user.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, Unique } from 'typeorm';

// Enum pour les rôles d'utilisateur
export enum UserRole {
  PROFESSIONNEL_AUTO = 'professionnel_auto',
  CLIENT_FINAL = 'client_final',
}

@Entity() // Déclare cette classe comme une entité (table)
@Unique(['phoneNumber']) // Assure que le phoneNumber est unique dans la base de données
export class User {
  @PrimaryGeneratedColumn('uuid') // Crée un ID unique de type UUID
  id: string;

  @Column({ nullable: false })
  phoneNumber: string;

  @Column({ nullable: false })
  password: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.CLIENT_FINAL,
    nullable: false,
  })
  role: UserRole;

  @Column({ default: false })
  isVerified: boolean;

  @Column({ nullable: true })
  otp?: string;

  @Column({ nullable: true })
  otpExpiresAt?: Date;

  // --- Champs spécifiques au Professionnel Auto ---
  @Column({ nullable: true })
  companyName?: string;

  @Column({ nullable: true })
  logoUrl?: string;

  @Column({ nullable: true })
  coverPhotoUrl?: string;

  @Column({ nullable: true })
  contactEmail?: string;

  @Column({ nullable: true })
  address?: string;

  @Column({ nullable: true })
  description?: string;

  // --- Champs spécifiques au Client Final ---
  @Column({ nullable: true })
  firstName?: string;

  @Column({ nullable: true })
  lastName?: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}
