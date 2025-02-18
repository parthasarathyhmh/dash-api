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

      request.user = payload;
    } catch {
      throw new UnauthorizedException('Invalid token');
    }
    const requiredPermissions = this.reflector.get<string>(
      'permissions',
      context.getHandler(),
    );

    if (!requiredPermissions) return true;
    if (requiredPermissions) {
      const availablePermissions = await this.getAvailablePermissions(
        request.user.roleIds,
      );
      if (
        !this.hasRequiredPermissions(availablePermissions, requiredPermissions)
      ) {
        throw new UnauthorizedException('Insufficient permissions');
      }
    }

    return true;
  }

  private async getAvailablePermissions(roleIds: number[]): Promise<any[]> {
    return Promise.all(
      roleIds.map((roleId) => this.rolesService.getProfile(roleId)),
    );
  }

  private hasRequiredPermissions(
    availablePermissions: any[],
    requiredPermissions: string,
  ): boolean {
    if (!availablePermissions.length) {
      return false;
    }
    console.log('availablePermissions', JSON.stringify(availablePermissions));
    console.log(requiredPermissions);

    const [module, triggeredAction] = requiredPermissions?.split('_') || [];
    if (!module || !triggeredAction) {
      throw new UnauthorizedException('Invalid required permissions format');
    }

    return availablePermissions.some((permit) => {
      const userPermissions = permit.permissions;
      console.log(userPermissions);

      return userPermissions?.[module]?.includes(triggeredAction);
    });
  }
}
