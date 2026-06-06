import { Routes } from '@angular/router';
import { Invitados } from './views/invitados/invitados';
import { Admin } from './views/admin/admin';

export const routes: Routes = [
  { path: '', component: Invitados },
  { path: 'admin', component: Admin },
];
