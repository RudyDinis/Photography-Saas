import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: "full",
        loadComponent: () => {
            return import('./pages/home/home').then(
                (m) => m.Home
            )
        },
    },
    {
        path: 'faq',
        pathMatch: "full",
        loadComponent: () => {
            return import('./pages/faq/faq').then(
                (m) => m.Faq
            )
        },
    },
    {
        path: 'pricing',
        pathMatch: "full",
        loadComponent: () => {
            return import('./pages/pricing/pricing').then(
                (m) => m.Pricing
            )
        },
    },
    {
        path: 'features',
        pathMatch: "full",
        loadComponent: () => {
            return import('./pages/features/features').then(
                (m) => m.Features
            )
        },
    },
    {
        path: 'login',
        pathMatch: "full",
        loadComponent: () => {
            return import('./pages/login/login').then(
                (m) => m.Login
            )
        },
    },
    {
        path: 'signup',
        pathMatch: "full",
        loadComponent: () => {
            return import('./pages/signup/signup').then(
                (m) => m.Signup
            )
        },
    },
];
