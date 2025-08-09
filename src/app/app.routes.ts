
import { Routes } from '@angular/router';


export const routes: Routes = [

  {path: '', redirectTo: 'home', pathMatch: 'full'},

  {path: 'home', loadComponent: () => import('./home/home').then(c => c.Home), title: 'Home'},

  {path: 'about', loadComponent: () => import('./about/about').then(c => c.About), title: 'About'},

  {path: 'portfolio', loadComponent: () => import('./portfolio/portfolio').then(c => c.Portfolio), title: 'Portfolio'},

  {path: 'contact', loadComponent: () => import('./contact/contact').then(c => c.Contact), title: 'Contact'},

  {path: '**', loadComponent: () => import('./notfound/notfound').then(c => c.Notfound)}
];
