import { Component, EventEmitter, inject, Output, output, signal } from '@angular/core';
import { routes } from '../../../app.routes';
import { Title } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map, tap } from 'rxjs';
import { AsyncPipe, CommonModule } from '@angular/common';

export interface options {
  label: string
  color: string
  category: string
  focusRing: string
}

export const NavOptions: options[]=[
  {
    label:'Restaurantes',
    color:'bg-blue-600',
    category:'RESTAURANTES',
    focusRing:'focus:ring-blue-200'
  },
  {
    label:'Viveres',
    color:'bg-red-500',
    category:'VIVERES',
    focusRing:'focus:ring-red-200'
  },
  {
    label:'Plasticos',
    color:'bg-indigo-500',
    category:'PLASTICOS',
    focusRing:'focus:ring-green-200'
  },
  {
    label:'Comercios',
    color:'bg-amber-400',
    category:'COMERCIOS',
    focusRing:'focus:ring-amber-200'
  },
]

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent { 
  menuOpen = false;

  navOptions=NavOptions


  router=inject(Router)

  selectedCategory = signal<string | null>(null);
  @Output() loginClick = new EventEmitter<void>();

  openLogin(){
    this.loginClick.emit()
  }

  selectCategory(cat: string) {
    this.selectedCategory.set(this.selectedCategory() === cat ? null : cat);
    console.log(cat)
  }

  routes= routes.map((route) =>({
    path: route.path,
    title: `${route.title ?? 'Travelign Condor'}`
  })).filter(route=> route.path!=='**')
    
    pageTitle$ = this.router.events.pipe(
      filter(event=> event instanceof NavigationEnd),
      tap(
        event=>console.log(event)
      ),
      map(event => event.url),
      map(url=> routes.find(route=>`/${route.path}`===url)?.title ?? 'mapas')
    )
}
