import { Route } from '@angular/router';
import { HomeComponent } from './pages/home';  // 👈 archivo home.ts

export const appRoutes: Route[] = [
  { path: '', component: HomeComponent },  // 🏠 Home como ruta principal

  {
    path: 'historia',
    loadComponent: () =>
      import('./pages/historia').then((m) => m.HistoriaComponent),
  },
  {
    path: 'razas-populares',
    loadComponent: () =>
      import('./pages/razas-populares').then(
        (m) => m.RazasPopularesComponent,
      ),
  },
  {
    path: 'galeria',
    loadComponent: () =>
      import('./pages/galeria').then((m) => m.GaleriaComponent),
  },
  {
    path: 'multimedia',
    loadComponent: () =>
      import('./pages/multimedia').then((m) => m.MultimediaComponent),
  },
  {
    path: 'tablas',
    loadComponent: () =>
      import('./pages/tablas').then((m) => m.TablasComponent),
  },
  {
    path: 'formulario',
    loadComponent: () =>
      import('./pages/formulario').then((m) => m.FormularioComponent),
  },
  {
    path: 'contacto',
    loadComponent: () =>
      import('./pages/contacto').then((m) => m.ContactoComponent),
  },

  { path: '**', redirectTo: '' },
];
