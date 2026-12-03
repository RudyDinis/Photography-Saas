import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'home',
      },
      {
        path: 'home',
        loadComponent: () => import('./pages/dashboard/components/home/home').then((m) => m.Home),
      },
      {
        path: 'clients',
        loadComponent: () =>
          import('./pages/dashboard/components/clients/clients').then((m) => m.Clients),
      },
      {
        path: 'projects',
        loadComponent: () =>
          import('./pages/dashboard/components/projects/projects').then((m) => m.Projects),
      },
      {
        path: 'galleries/new',
        loadComponent: () =>
          import('./pages/dashboard/components/gallery-create/gallery-create').then(
            (m) => m.GalleryCreate,
          ),
      },
      {
        path: 'galleries/:id',
        loadComponent: () =>
          import('./pages/dashboard/components/gallery-editor/gallery-editor').then(
            (m) => m.GalleryEditor,
          ),
      },
      {
        path: 'galleries',
        loadComponent: () =>
          import('./pages/dashboard/components/galleries/galleries').then((m) => m.Galleries),
      },
      {
        path: 'quotes/new',
        loadComponent: () =>
          import('./pages/dashboard/components/quote-editor/quote-editor').then(
            (m) => m.QuoteEditor,
          ),
      },
      {
        path: 'quotes',
        loadComponent: () =>
          import('./pages/dashboard/components/quotes/quotes').then((m) => m.Quotes),
      },
      {
        path: 'invoices',
        loadComponent: () =>
          import('./pages/dashboard/components/invoices/invoices').then((m) => m.Invoices),
      },
      {
        path: 'accounting',
        loadComponent: () =>
          import('./pages/dashboard/components/accounting/accounting').then((m) => m.Accounting),
      },
      {
        path: 'statistics',
        loadComponent: () =>
          import('./pages/dashboard/components/statistics/statistics').then((m) => m.Statistics),
      },
      {
        path: 'vitrine',
        loadComponent: () =>
          import('./pages/dashboard/components/vitrine/vitrine').then((m) => m.Vitrine),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./pages/dashboard/components/settings/settings').then((m) => m.Settings),
      },
      {
        path: 'storage',
        loadComponent: () =>
          import('./pages/dashboard/components/storage/storage').then((m) => m.Storage),
      },
    ],
  },
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => {
      return import('./pages/home/home').then((m) => m.Home);
    },
  },
  {
    path: 'discover',
    pathMatch: 'full',
    loadComponent: () => import('./pages/discover/discover').then((m) => m.Discover),
  },
  {
    path: 'faq',
    pathMatch: 'full',
    loadComponent: () => {
      return import('./pages/faq/faq').then((m) => m.Faq);
    },
  },
  {
    path: 'pricing',
    pathMatch: 'full',
    loadComponent: () => {
      return import('./pages/pricing/pricing').then((m) => m.Pricing);
    },
  },
  {
    path: 'features',
    pathMatch: 'full',
    loadComponent: () => {
      return import('./pages/features/features').then((m) => m.Features);
    },
  },
  {
    path: 'login',
    pathMatch: 'full',
    loadComponent: () => {
      return import('./pages/login/login').then((m) => m.Login);
    },
  },
  {
    path: 'signup',
    pathMatch: 'full',
    loadComponent: () => {
      return import('./pages/signup/signup').then((m) => m.Signup);
    },
  },
];
