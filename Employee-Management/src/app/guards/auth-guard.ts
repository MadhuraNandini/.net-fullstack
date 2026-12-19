
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService, UserRole } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  // Check whether user is logged in
  if (!authService.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }

  // Get required role from route
  const requiredRole = route.data['role'] as UserRole;

  // Check user role
  if (authService.getRole() !== requiredRole) {
    return router.createUrlTree(['/unauthorized']);
  }

  return true;
};
