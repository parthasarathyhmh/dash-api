import { SetMetadata, UseGuards, applyDecorators } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';
import { CONFIG } from 'src/config/constants';

/**
 * Custom decorator to set permissions metadata for route handlers.
 *
 * @param permissions - List of permissions required for the route.
 * @returns A custom decorator function.
 */
export const Permissions = (...permissions: string[]): MethodDecorator => {
  try {
    const [firstPermission] = permissions;
    const [, module] = firstPermission?.split('_') || [];
    module && permissions.push(`${CONFIG.ACTIONS.MANAGE}_${module}`);
    return applyDecorators(
      SetMetadata('permissions', permissions),
      UseGuards(AuthGuard),
    );
  } catch (error) {
    console.error('Error in Permissions decorator:', error);
    throw new Error('Failed to apply Permissions decorator');
  }
};
