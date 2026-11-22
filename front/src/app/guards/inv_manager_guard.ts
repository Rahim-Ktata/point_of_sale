import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth_service/auth-service';

export const invManagerGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  return authService.hasRole('INVENTORY_MANAGER');
};
