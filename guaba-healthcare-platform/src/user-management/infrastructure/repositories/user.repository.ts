import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserRepository as IUserRepository } from '../../domain/repositories/user.repository.interface';
import { User } from '../../domain/entities/user.entity';
import { UserId } from '../../domain/value-objects/user-id.vo';
import { Email } from '@shared/domain/value-objects/email.vo';
import { Phone } from '@shared/domain/value-objects/phone.vo';
import { UserType } from '../../domain/enums/user-type.enum';
import { UserStatus } from '../../domain/enums/user-status.enum';
import { Region } from '@shared/domain/enums/region.enum';
import { UserEntity } from '../persistence/user.entity';

@Injectable()
export class UserRepositoryImpl implements IUserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>
  ) {}

  async save(user: User): Promise<void> {
    const userEntity = this.mapToEntity(user);
    await this.userRepository.save(userEntity);
  }

  async findById(id: UserId): Promise<User | null> {
    const userEntity = await this.userRepository.findOne({
      where: { id: id.getValue() }
    });
    
    if (!userEntity) {
      return null;
    }

    return this.mapToDomain(userEntity);
  }

  async findByEmail(email: Email): Promise<User | null> {
    const userEntity = await this.userRepository.findOne({
      where: { email: email.getValue() }
    });
    
    if (!userEntity) {
      return null;
    }

    return this.mapToDomain(userEntity);
  }

  async findByPhone(phone: Phone): Promise<User | null> {
    const userEntity = await this.userRepository.findOne({
      where: { 
        phone: phone.getFullNumber(),
        phoneCountryCode: phone.getCountryCode()
      }
    });
    
    if (!userEntity) {
      return null;
    }

    return this.mapToDomain(userEntity);
  }

  async findByType(type: UserType): Promise<User[]> {
    const userEntities = await this.userRepository.find({
      where: { type: type }
    });

    return userEntities.map(entity => this.mapToDomain(entity));
  }

  async findByStatus(status: UserStatus): Promise<User[]> {
    const userEntities = await this.userRepository.find({
      where: { status: status }
    });

    return userEntities.map(entity => this.mapToDomain(entity));
  }

  async findByRegion(region: Region): Promise<User[]> {
    const userEntities = await this.userRepository.find({
      where: { region: region }
    });

    return userEntities.map(entity => this.mapToDomain(entity));
  }

  async findByEmailAndRegion(email: Email, region: Region): Promise<User | null> {
    const userEntity = await this.userRepository.findOne({
      where: { 
        email: email.getValue(),
        region: region
      }
    });
    
    if (!userEntity) {
      return null;
    }

    return this.mapToDomain(userEntity);
  }

  async exists(id: UserId): Promise<boolean> {
    const count = await this.userRepository.count({
      where: { id: id.getValue() }
    });
    return count > 0;
  }

  async existsByEmail(email: Email): Promise<boolean> {
    const count = await this.userRepository.count({
      where: { email: email.getValue() }
    });
    return count > 0;
  }

  async existsByPhone(phone: Phone): Promise<boolean> {
    const count = await this.userRepository.count({
      where: { 
        phone: phone.getFullNumber(),
        phoneCountryCode: phone.getCountryCode()
      }
    });
    return count > 0;
  }

  async delete(id: UserId): Promise<void> {
    await this.userRepository.delete({ id: id.getValue() });
  }

  async count(): Promise<number> {
    return await this.userRepository.count();
  }

  async countByType(type: UserType): Promise<number> {
    return await this.userRepository.count({
      where: { type: type }
    });
  }

  async countByStatus(status: UserStatus): Promise<number> {
    return await this.userRepository.count({
      where: { status: status }
    });
  }

  async countByRegion(region: Region): Promise<number> {
    return await this.userRepository.count({
      where: { region: region }
    });
  }

  private mapToEntity(user: User): UserEntity {
    const userEntity = new UserEntity();
    userEntity.id = user.getId().getValue();
    userEntity.email = user.getEmail().getValue();
    userEntity.phone = user.getPhone()?.getFullNumber();
    userEntity.phoneCountryCode = user.getPhone()?.getCountryCode();
    userEntity.profile = user.getProfile();
    userEntity.type = user.getType();
    userEntity.status = user.getStatus();
    userEntity.region = user.getRegion();
    userEntity.emailVerified = user.isEmailVerified();
    userEntity.phoneVerified = user.isPhoneVerified();
    userEntity.emailVerifiedAt = user.getEmailVerifiedAt();
    userEntity.phoneVerifiedAt = user.getPhoneVerifiedAt();
    userEntity.lastLoginAt = user.getLastLoginAt();
    userEntity.createdAt = user.getCreatedAt();
    userEntity.updatedAt = user.getUpdatedAt();
    return userEntity;
  }

  private mapToDomain(userEntity: UserEntity): User {
    // This is a simplified mapping - in a real implementation,
    // you'd need to reconstruct the User domain entity properly
    // For now, we'll create a basic structure
    const userId = new UserId(userEntity.id);
    const email = new Email(userEntity.email);
    const phone = userEntity.phone && userEntity.phoneCountryCode 
      ? new Phone(userEntity.phone, userEntity.phoneCountryCode)
      : undefined;

    // Create user with all the properties
    const user = new User(
      userId,
      email,
      userEntity.profile,
      userEntity.type,
      userEntity.region,
      phone
    );

    // Set additional properties that were loaded from database
    // Note: This is a simplified approach - in reality, you'd need
    // to properly reconstruct the domain entity with all its state
    
    return user;
  }
}
