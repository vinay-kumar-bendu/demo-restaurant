import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'Masala Garden - Home',
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.component').then((m) => m.AboutComponent),
    title: 'About - Masala Garden',
  },
  {
    path: 'achievements',
    loadComponent: () =>
      import('./pages/achievements/achievements.component').then((m) => m.AchievementsComponent),
    title: 'Achievements - Masala Garden',
  },
  {
    path: 'franchises',
    loadComponent: () =>
      import('./pages/franchises/franchises.component').then((m) => m.FranchisesComponent),
    title: 'Franchises - Masala Garden',
  },
  {
    path: 'menu',
    loadComponent: () => import('./pages/menu/menu.component').then((m) => m.MenuComponent),
    title: 'Menu - Masala Garden',
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.component').then((m) => m.ContactComponent),
    title: 'Contact - Masala Garden',
  },
  {
    path: 'qr',
    loadComponent: () => import('./pages/qr/qr.component').then((m) => m.QrComponent),
    title: 'QR - Masala Garden',
  },
  { path: '**', redirectTo: '' },
];
