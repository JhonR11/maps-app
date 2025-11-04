import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./shared/components/navbar/navbar.component";
import { initFlowbite } from 'flowbite';
import { LoginModal } from "./pages/components/login-modal/login-modal";
import { RegisterModal } from "./pages/components/register-modal/register-modal";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, RegisterModal, LoginModal],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  ngOnInit(): void {
    initFlowbite();
  }
  loginOpen = signal(false);
  regisOpen = signal(false);
  title = 'maps-app';
}
