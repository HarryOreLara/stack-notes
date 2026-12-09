import { Routes } from '@angular/router';
export const routes: Routes = [
  { path: '', title: 'Inicio · Stack Notes', loadComponent: () => import('./features/home/home.page').then(m => m.HomePage) },
  { path: 'biblioteca', title: 'Biblioteca · Stack Notes', loadComponent: () => import('./features/library/library.page').then(m => m.LibraryPage) },
  { path: 'biblioteca/:technology/:module/:topic', loadComponent: () => import('./features/library/topic.page').then(m => m.TopicPage) },
  { path: 'areas/:area/:technology/:module', title: 'Módulo · Stack Notes', loadComponent: () => import('./features/library/browse.page').then(m => m.BrowsePage) },
  { path: 'areas/:area/:technology', title: 'Tecnología · Stack Notes', loadComponent: () => import('./features/library/browse.page').then(m => m.BrowsePage) },
  { path: 'areas/:area', title: 'Área · Stack Notes', loadComponent: () => import('./features/library/browse.page').then(m => m.BrowsePage) },
  { path: 'biblioteca/:technology/:module', title: 'Módulo · Stack Notes', loadComponent: () => import('./features/library/browse.page').then(m => m.BrowsePage) },
  { path: 'biblioteca/:technology', title: 'Tecnología · Stack Notes', loadComponent: () => import('./features/library/browse.page').then(m => m.BrowsePage) },
  { path: '**', redirectTo: '' }
];
