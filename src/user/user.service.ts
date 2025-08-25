// src/user/user.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm'; // CHANGÉ : de InjectModel à InjectRepository
import { Repository } from 'typeorm';
import { User } from './entities/user.entity'; // CHANGÉ : de schema à entity

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>, // CHANGÉ : de Model<UserDocument> à Repository<User>
  ) {}

  /**
   * Trouve un utilisateur par son numéro de téléphone.
   * @param phoneNumber Le numéro de téléphone de l'utilisateur.
   * @returns L'entité utilisateur ou null si non trouvée.
   */
  async findByPhoneNumber(phoneNumber: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { phoneNumber } });
  }

  /**
   * Crée un nouvel utilisateur.
   * @param user Les données partielles de l'utilisateur à créer.
   * @returns L'entité du nouvel utilisateur créé.
   */
  async create(user: Partial<User>): Promise<User> {
    const newUser = this.userRepository.create(user);
    return this.userRepository.save(newUser);
  }

  /**
   * Met à jour un utilisateur existant par son ID.
   * @param id L'ID de l'utilisateur à mettre à jour.
   * @param updates Les mises à jour à appliquer.
   * @returns L'entité utilisateur mise à jour ou null si non trouvée.
   */
  async update(id: string, updates: Partial<User>): Promise<User | null> {
    await this.userRepository.update(id, updates);
    return this.userRepository.findOne({ where: { id } });
  }

  async findById(id: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { id } });
  }
}
