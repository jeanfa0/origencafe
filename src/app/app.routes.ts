import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/inicio/inicio').then(m => m.InicioComponent) },
  { path: 'acerca', loadComponent: () => import('./pages/acerca/acerca').then(m => m.AcercaComponent) },
  { path: 'promocion', loadComponent: () => import('./pages/promocion/promocion').then(m => m.PromocionComponent) },
  { path: 'ubicacion', loadComponent: () => import('./pages/ubicacion/ubicacion').then(m => m.UbicacionComponent) },
  { path: 'login', loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent) },
  { path: 'registro', loadComponent: () => import('./pages/registro/registro').then(m => m.RegistroComponent) },
  { path: 'terminos', loadComponent: () => import('./pages/terminos/terminos').then(m => m.TerminosComponent) },
  { path: 'carrito', loadComponent: () => import('./pages/carrito/carrito').then(m => m.CarritoComponent) },
  { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.DashboardComponent), canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];
