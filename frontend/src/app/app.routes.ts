import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login.component';
import { MainLayoutComponent } from './layout/mainLayout/mainLayout.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { authGuard } from './core/guards/authGuard';

import { Empresas } from './features/empresas/empresas';
import { Tramites } from './features/tramites/tramites';
import { Pagos } from './features/pagos/pagos';
import { Users } from './features/users/users';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },

  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'empresas', component: Empresas },
      { path: 'tramites', component: Tramites },
      { path: 'pagos', component: Pagos },
      { path: 'users', component: Users },
    ],
  },

  {
    path: '**',
    redirectTo: 'dashboard',
  },
];