import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path : '',
    loadComponent: () =>
      import('./home-page/home-page').then(m => m.HomePage),
  },
  {
    path : 'contact',
    loadComponent: () =>
      import('./contact-page/contact-page').then(m => m.ContactPage),
  },
  {
    path : 'about',
    loadComponent: () =>
      import('./about-page/about-page').then(m => m.AboutPage),
  },
  {
    path : 'diplomes',
    loadComponent: () =>
      import('./diplomes-page/diplomes-page').then(m => m.DiplomesPage),
  },
  {
    path : 'realisations',
    loadComponent: () =>
      import('./realisations-page/realisations-page').then(m => m.RealisationsPage),
  },
  {
    path : 'references',
    loadComponent: () =>
      import('./references-page/references-page').then(m => m.ReferencesPage),
  },
  {
    path : 'temoignages',
    loadComponent: () =>
      import('./temoignages-page/temoignages-page').then(m => m.TemoignagesPage),
  },



];
