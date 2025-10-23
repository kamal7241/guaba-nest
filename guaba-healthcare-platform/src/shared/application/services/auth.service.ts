import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private config: ConfigService,
  ) {}

  async validateUser(username: string, password: string) {
    // Support both email and phone login (like legacy)
    const isEmail = username.includes('@');
    const user = await this.prisma.user.findFirst({
      where: isEmail ? { email: username } : { phone: username },
      include: {
        roles: { include: { role: true } },
        profile: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (user.status !== 'Active') {
      throw new UnauthorizedException('Account is not active');
    }

    if (password && user.password) {
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        throw new UnauthorizedException('Invalid credentials');
      }
    }

    return user;
  }

  async login(user: any) {
    const payload = { 
      sub: Number(user.id), 
      email: user.email,
      roles: user.roles.map(r => r.role.name),
    };

    return {
      access_token: this.jwtService.sign(payload),
      token_type: 'Bearer',
      expires_in: this.config.get('jwt.expiresIn'),
      user: {
        id: Number(user.id),
        name: user.name,
        email: user.email,
        phone: user.phone,
        roles: user.roles.map(r => r.role.name),
        profile: user.profile,
      },
    };
  }

  async register(data: any) {
    // Check if user exists
    const existingUser = await this.prisma.user.findFirst({
      where: {
        OR: [
          { email: data.email },
          { phone: data.phone },
        ],
      },
    });

    if (existingUser) {
      throw new BadRequestException('User already exists');
    }

    // Hash password if provided
    const hashedPassword = data.password 
      ? await bcrypt.hash(data.password, 10)
      : null;

    // Create user
    const user = await this.prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        password: hashedPassword,
        status: 'Active',
      },
    });

    // Assign default role (patient)
    const patientRole = await this.prisma.role.findFirst({
      where: { name: 'patient', guard_name: 'api' },
    });

    if (patientRole) {
      await this.prisma.modelHasRole.create({
        data: {
          role_id: patientRole.id,
          model_id: user.id,
          model_type: 'App\\Models\\User',
        },
      });
    }

    return user;
  }

  async verifyEmail(userId: number) {
    return this.prisma.user.update({
      where: { id: BigInt(userId) },
      data: { email_verified_at: new Date() },
    });
  }

  async verifyPhone(userId: number) {
    return this.prisma.user.update({
      where: { id: BigInt(userId) },
      data: { phone_verified_at: new Date() },
    });
  }
}

