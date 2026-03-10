import { Component, inject, OnInit } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar';
import { FooterComponent } from '../../components/footer/footer';
import { RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarritoService } from '../../services/carrito.service';
import { ProductosService, Producto } from '../../services/productos.service';
import { AuthService, UserProfile } from '../../services/auth.service';
import { LeadsService } from '../../services/leads.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-promocion',
  standalone: true,
  imports: [NavbarComponent, FooterComponent, RouterLink, AsyncPipe, FormsModule], templateUrl: './promocion.html',
  styleUrl: './promocion.css'
})
export class PromocionComponent implements OnInit {
  carrito = inject(CarritoService);
  productosService = inject(ProductosService);
  authService = inject(AuthService);
  leadsService = inject(LeadsService);

  productos$: Observable<Producto[]> = this.productosService.getProductos();
  perfil: UserProfile | null = null;
  productoAgregado: string | null = null;

  // Lead form
  leadNombre = '';
  leadEmail = '';
  leadMensaje = '';
  enviandoLead = false;
  leadEnviado = false;

  async ngOnInit(): Promise<void> {
    const u = this.authService.currentUser;
    if (u) this.perfil = await this.authService.getPerfil(u.uid);
  }

  precioFinal(precio: number): number {
    return this.tieneVip() ? Math.round(precio * 0.8) : precio;
  }

  tieneVip(): boolean {
    return !!(this.perfil?.vip && new Date(this.perfil.vipExpira) >= new Date());
  }

  agregarAlCarrito(producto: Producto): void {
    if (!producto.id) return;
    this.carrito.agregar({
      id: producto.id as any,
      nombre: producto.nombre,
      precio: this.precioFinal(producto.precio),
      imagen: producto.imagen,
      origen: producto.origen,
    });
    this.productoAgregado = producto.id;
    setTimeout(() => this.productoAgregado = null, 1500);
  }

  async enviarLead(): Promise<void> {
    if (!this.leadNombre || !this.leadEmail) return;
    this.enviandoLead = true;
    try {
      await this.leadsService.guardarLead({
        nombre: this.leadNombre,
        email: this.leadEmail,
        mensaje: this.leadMensaje,
        fecha: new Date().toISOString(),
        estado: 'nuevo',
      });
      this.leadEnviado = true;
      this.leadNombre = '';
      this.leadEmail = '';
      this.leadMensaje = '';
      setTimeout(() => this.leadEnviado = false, 4000);
    } finally {
      this.enviandoLead = false;
    }
  }
  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}