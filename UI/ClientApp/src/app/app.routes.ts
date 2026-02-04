import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'products', pathMatch: 'full' },
    { path: 'login', loadComponent: () => import('./login/login.component').then(m => m.LoginComponent) },
    {
        path: 'products',
        loadComponent: () => import('./product-list/product-list.component').then(m => m.ProductListComponent),
        canActivate: [authGuard]
    },
    {
        path: 'products/add',
        loadComponent: () => import('./product-form/product-form.component').then(m => m.ProductFormComponent),
        canActivate: [authGuard]
    },
    {
        path: 'products/edit/:id',
        loadComponent: () => import('./product-form/product-form.component').then(m => m.ProductFormComponent),
        canActivate: [authGuard]
    }
];
