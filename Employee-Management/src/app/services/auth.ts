
import { Injectable } from '@angular/core';

export type UserRole = 'ADMIN' | 'EMPLOYEE';

export interface User {
  email: string;
  password: string;
  role: UserRole;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
    private users = [
  {
    email: 'admin@gmail.com',
    password: 'Admin@123',
    role: 'ADMIN',
    name: 'Admin'
  },
  {
    email: 'employee@gmail.com',
    password: 'Employee@123',
    role: 'EMPLOYEE',
    name: 'Ravi Kumar'
  }
];
login(email: string, password: string): boolean {
  const user = this.users.find(
    u => u.email === email.trim() && u.password === password
  );

  if (user) {
    localStorage.setItem('currentUser', JSON.stringify({
      email: user.email,
      name: user.name,
      role: user.role
    }));

    return true;
  }

  return false;
}
  

  getUser() {
    const user = localStorage.getItem('currentUser');

    return user ? JSON.parse(user) : null;
  }

  getRole(): UserRole | null {
    return this.getUser()?.role ?? null;
  }

  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }

  logout(): void {
    localStorage.removeItem('currentUser');
  }
}
