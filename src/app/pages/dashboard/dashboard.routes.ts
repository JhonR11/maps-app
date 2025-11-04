
import { Routes } from '@angular/router';
import Dashboard from './dashboard';
export default [
  {
    path: '',
    loadComponent: ()=> import('./dashboard')
  },

] as Routes;