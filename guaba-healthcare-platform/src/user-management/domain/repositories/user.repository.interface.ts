import { User } from '../entities/user.entity';
import { UserId } from '../value-objects/user-id.vo';
import { Email } from '@shared/domain/value-objects/email.vo';
import { Phone } from '@shared/domain/value-objects/phone.vo';
import { UserType } from '../enums/user-type.enum';
import { UserStatus } from '../enums/user-status.enum';
import { Region } from '@shared/domain/enums/region.enum';

export const USER_REPOSITORY = Symbol('UserRepository');

export interface UserRepository {
  save(user: User): Promise<void>;
  findById(id: UserId): Promise<User | null>;
  findByEmail(email: Email): Promise<User | null>;
  findByPhone(phone: Phone): Promise<User | null>;
  findByType(type: UserType): Promise<User[]>;
  findByStatus(status: UserStatus): Promise<User[]>;
  findByRegion(region: Region): Promise<User[]>;
  findByEmailAndRegion(email: Email, region: Region): Promise<User | null>;
  exists(id: UserId): Promise<boolean>;
  existsByEmail(email: Email): Promise<boolean>;
  existsByPhone(phone: Phone): Promise<boolean>;
  delete(id: UserId): Promise<void>;
  count(): Promise<number>;
  countByType(type: UserType): Promise<number>;
  countByStatus(status: UserStatus): Promise<number>;
  countByRegion(region: Region): Promise<number>;
}
