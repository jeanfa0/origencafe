import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { CarritoService } from '../../services/carrito.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, AsyncPipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent {
  carrito = inject(CarritoService);
  auth = inject(AuthService);

  items$ = this.carrito.items$;
  user$ = this.auth.user$;

  get totalItems(): number {
    return this.carrito.totalItems;
  }

  logout(): void {
    this.auth.logout();
  }
}
