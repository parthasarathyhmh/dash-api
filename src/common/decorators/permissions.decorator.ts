import { SetMetadata, UseGuards, applyDecorators } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';

/**
 * Custom decorator to set permissions metadata for route handlers.
 *
 * @param permissions - List of permissions required for the route.
 * @returns A custom decorator function.
 */
export const Permissions = (...permissions: string[]): MethodDecorator => {
  try {
    const [firstPermission] = permissions;
    return applyDecorators(
      SetMetadata('permissions', firstPermission),
      UseGuards(AuthGuard),
    );
  } catch (error) {
    throw new Error('Failed to apply Permissions decorator');
  }
};
