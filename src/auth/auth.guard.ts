import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { FastifyRequest } from 'fastify';

import { RolesService } from 'src/role-permission/roles/roles.service';

@Injectable()
export class AuthGuard implements CanActivate {
  private readonly jwtSecret: string;

  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly reflector: Reflector,
    private readonly rolesService: RolesService,
  ) {
    this.jwtSecret = this.configService.get<string>('PASSWORD_SECRET');
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context
      .switchToHttp()
      .getRequest<FastifyRequest & { query: { token?: string } }>();
    const authorizationHeader =
      request.headers.authorization || (request.query.token as string);
    const token = authorizationHeader?.replace(/^Bearer\s/, '');

    if (!token) {
      throw new UnauthorizedException('Token not found');
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: this.jwtSecret,
      });

      const authUser = payload;
      request.user = authUser;

      const requiredPermissions = this.reflector.get<string[]>(
        'permissions',
        context.getHandler(),
      );

      if (!requiredPermissions) return true;
      console.log(authUser);
      if (requiredPermissions) {
        const availablePermissions = await this.getAvailablePermissions(
          authUser.roleIds,
        );
        console.log(availablePermissions);
        if (
          !this.hasRequiredPermissions(
            availablePermissions,
            requiredPermissions,
          )
        ) {
          throw new UnauthorizedException('Insufficient permissions');
        }
      }
    } catch (error) {
      console.error(error);
      throw new UnauthorizedException('Invalid token');
    }

    return true;
  }

  private async getAvailablePermissions(roleIds: number[]): Promise<any[]> {
    return Promise.all(
      roleIds.map((roleId) => this.rolesService.getProfile(roleId)),
    );
  }

  private hasRequiredPermissions(
    userData: any,
    requiredPermissions: string[],
  ): boolean {
    const userPermissions = userData.role.permissions;
    const res = requiredPermissions.some((permission) =>
      userPermissions.includes(permission),
    );
    return res;
  }
}
