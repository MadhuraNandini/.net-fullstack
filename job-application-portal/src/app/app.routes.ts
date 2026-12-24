import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { Apply } from './components/apply/apply';
import { Applications } from './components/applications/applications';
import { ApplicationDetails } from './components/application-details/application-details';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'apply', component: Apply },
  { path: 'applications', component: Applications },
  { path: 'applications/:id', component: ApplicationDetails },
  { path: '**', redirectTo: 'home' }
];