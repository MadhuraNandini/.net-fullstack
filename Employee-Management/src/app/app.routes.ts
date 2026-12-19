
import { Routes } from '@angular/router';

import { LoginComponent } from './components/login/login';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard';
import { EmployeeDashboardComponent } from './components/employee-dashboard/employee-dashboard';
import { EmployeeListComponent } from './components/employee-list/employee-list';
import { UnauthorizedComponent } from './components/unauthorized/unauthorized';

import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'admin/dashboard',
    component: AdminDashboardComponent,
    canActivate: [authGuard],
    data: { role: 'ADMIN' }
  },

  {
    path: 'admin/employees',
    component: EmployeeListComponent,
    canActivate: [authGuard],
    data: { role: 'ADMIN' }
  },

  {
    path: 'employee/dashboard',
    component: EmployeeDashboardComponent,
    canActivate: [authGuard],
    data: { role: 'EMPLOYEE' }
  },

  {
    path: 'unauthorized',
    component: UnauthorizedComponent
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];
