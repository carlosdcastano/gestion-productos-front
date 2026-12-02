import { Routes } from '@angular/router';
import { adminGuard, guestGuard } from './core/guards/auth.guard';
import { Shell } from './layout/shell/shell';
import { Home } from './features/home/home';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { CategoriesPage } from './features/categories/categories-page/categories-page';
import { CategoryForm } from './features/categories/category-form/category-form';

export const routes: Routes = [
  {
    path: '',
    component: Shell,
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Inicio',
        component: Home,
      },
      {
        path: 'login',
        title: 'Iniciar sesión',
        canActivate: [guestGuard],
        component: Login,
      },
      {
        path: 'register',
        title: 'Crear cuenta',
        canActivate: [guestGuard],
        component: Register,
      },
      {
        path: 'categories',
        title: 'Categorías',
        component: CategoriesPage,
      },
      {
        path: 'categories/new',
        title: 'Nueva categoría',
        canActivate: [adminGuard],
        component: CategoryForm,
      },
      {
        path: 'categories/:id/edit',
        title: 'Editar categoría',
        canActivate: [adminGuard],
        component: CategoryForm,
      },

      { path: '**', redirectTo: '' },
    ],
  },
];
