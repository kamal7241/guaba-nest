import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private config: ConfigService,
    private prisma: PrismaService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: config.get('jwt.secret'),
      ignoreExpiration: false,
    });
  }

  async validate(payload: { sub: number; email: string }) {
    const user = await this.prisma.user.findUnique({
      where: { id: BigInt(payload.sub) },
      include: {
        roles: {
          include: {
            role: {
              include: {
                permissions: {
                  include: { permission: true }
                }
              }
            }
          }
        },
        permissions: {
          include: { permission: true }
        },
        profile: true,
      },
    });

    if (!user || user.status !== 'Active') {
      throw new UnauthorizedException('User not found or inactive');
    }

    return {
      id: Number(user.id),
      email: user.email,
      name: user.name,
      phone: user.phone,
      roles: user.roles.map(r => r.role.name),
      permissions: this.extractPermissions(user),
    };
  }

  private extractPermissions(user: any): string[] {
    const rolePermissions = user.roles.flatMap(r => 
      r.role.permissions.map(p => p.permission.name)
    );
    const directPermissions = user.permissions.map(p => p.permission.name);
    return [...new Set([...rolePermissions, ...directPermissions])];
  }
}

