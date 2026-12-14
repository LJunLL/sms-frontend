import { Routes } from '@angular/router';
import { authGuard } from './auth/guards/auth-guard';
import { guestGuard } from './auth/guards/guest-guard';
import { adminGuard } from './auth/guards/admin-guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./auth/pages/login-page/login-page'),
    canActivate: [guestGuard],
  },
  {
    path: '',
    loadComponent: () => import('./sms/layouts/sms-layout/sms-layout'),
    canActivate: [authGuard],
    children: [
      {
        path: 'students',
        loadComponent: () => import('./sms/pages/students-page/students-page'),
      },
      {
        path: 'students/new',
        loadComponent: () => import('./sms/pages/student-form-page/student-form-page'),
        canActivate: [adminGuard],
      },
      {
        path: 'students/:id/edit',
        loadComponent: () => import('./sms/pages/student-form-page/student-form-page'),
        canActivate: [adminGuard],
      },
      {
        path: 'teachers',
        loadComponent: () => import('./sms/pages/teachers-page/teachers-page'),
      },
      {
        path: 'teachers/new',
        loadComponent: () => import('./sms/pages/teacher-form-page/teacher-form-page'),
        canActivate: [adminGuard],
      },
      {
        path: 'teachers/:id/edit',
        loadComponent: () => import('./sms/pages/teacher-form-page/teacher-form-page'),
        canActivate: [adminGuard],
      },
      {
        path: 'enrollments',
        loadComponent: () => import('./sms/pages/enrollments-page/enrollments-page'),
      },
      {
        path: 'enrollments/new',
        loadComponent: () => import('./sms/pages/enrollment-form-page/enrollment-form-page'),
        canActivate: [adminGuard],
      },
      {
        path: 'subjects',
        loadComponent: () => import('./sms/pages/subjects-page/subjects-page'),
      },
      {
        path: 'subjects/new',
        loadComponent: () => import('./sms/pages/subject-form-page/subject-form-page'),
        canActivate: [adminGuard],
      },
      {
        path: 'subjects/:id/edit',
        loadComponent: () => import('./sms/pages/subject-form-page/subject-form-page'),
        canActivate: [adminGuard],
      },
      {
        path: 'courses',
        loadComponent: () => import('./sms/pages/courses-page/courses-page'),
      },
      {
        path: 'courses/new',
        loadComponent: () => import('./sms/pages/course-form-page/course-form-page'),
        canActivate: [adminGuard],
      },
      {
        path: 'courses/:id/edit',
        loadComponent: () => import('./sms/pages/course-form-page/course-form-page'),
        canActivate: [adminGuard],
      },
      {
        path: 'students/import',
        loadComponent: () => import('./sms/pages/student-import-page/student-import-page'),
        canActivate: [adminGuard],
      },
      { path: '', redirectTo: 'students', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: '' },
];
