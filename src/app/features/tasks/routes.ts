import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { AuthGuard } from '../../core/guards/auth.guard';

export const TASKS_ROUTES: Routes = [
  {
    path: '',
    canActivate: [() => inject(AuthGuard).canActivate()],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/list/task-list').then(m => m.TaskList)
      },
      {
        path: 'new',
        loadComponent: () =>
          import('./pages/form/task-form').then(m => m.TaskForm)
      },
      {
        path: 'edit/:id',
        loadComponent: () =>
          import('./pages/form/task-form').then(m => m.TaskForm)
      }
    ]
  }
];
