import { Entity, PrimaryColumn, Column, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { UserType } from '../../domain/enums/user-type.enum';
import { UserStatus } from '../../domain/enums/user-status.enum';
import { Region } from '@shared/domain/enums/region.enum';

@Entity('users')
@Index(['email'], { unique: true })
@Index(['phone', 'phoneCountryCode'], { unique: true, where: 'phone IS NOT NULL' })
@Index(['type'])
@Index(['status'])
@Index(['region'])
@Index(['createdAt'])
export class UserEntity {
  @PrimaryColumn('varchar', { length: 36 })
  id: string;

  @Column('varchar', { length: 255 })
  email: string;

  @Column('varchar', { length: 20, nullable: true })
  phone: string;

  @Column('varchar', { length: 5, nullable: true })
  phoneCountryCode: string;

  @Column('json')
  profile: {
    firstName: string;
    lastName: string;
    dateOfBirth?: Date;
    gender?: 'MALE' | 'FEMALE' | 'OTHER';
    avatar?: string;
    bio?: string;
    preferences?: Record<string, any>;
  };

  @Column('enum', { enum: UserType })
  type: UserType;

  @Column('enum', { enum: UserStatus, default: UserStatus.PENDING_VERIFICATION })
  status: UserStatus;

  @Column('enum', { enum: Region })
  region: Region;

  @Column('boolean', { default: false })
  emailVerified: boolean;

  @Column('boolean', { default: false })
  phoneVerified: boolean;

  @Column('timestamp', { nullable: true })
  emailVerifiedAt: Date;

  @Column('timestamp', { nullable: true })
  phoneVerifiedAt: Date;

  @Column('timestamp', { nullable: true })
  lastLoginAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
