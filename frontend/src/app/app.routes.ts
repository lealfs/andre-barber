
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.Home)
  },
  {
    path: 'servicos',
    loadComponent: () =>
      import('./pages/servicos/servicos').then(m => m.Servicos)
  },
  {
    path: 'agendamento',
    loadComponent: () =>
      import('./pages/agendamento/agendamento').then(m => m.Agendamento)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login)
  },
  {
    path: 'cadastro',
    loadComponent: () =>
      import('./pages/cadastro/cadastro').then(m => m.Cadastro)
  },
  {
    path: 'meus-agendamentos',
    loadComponent: () =>
      import('./pages/meus-agendamentos/meus-agendamentos').then(m => m.MeusAgendamentos)
  }
];
