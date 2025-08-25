// src/user/user.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // CHANGÉ : de MongooseModule à TypeOrmModule
import { User } from './entities/user.entity'; // CHANGÉ : de schema à entity
import { UserService } from './user.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]), // Enregistre l'entité User pour ce module
  ],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
