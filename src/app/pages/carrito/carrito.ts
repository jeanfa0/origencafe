import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { NavbarComponent } from '../../components/navbar/navbar';
import { FooterComponent } from '../../components/footer/footer';
import { CarritoService } from '../../services/carrito.service';
import { PedidosService } from '../../services/pedidos.service';
import { AuthService, UserProfile } from '../../services/auth.service';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [NavbarComponent, FooterComponent, RouterLink, AsyncPipe],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css'
})
export class CarritoComponent implements OnInit {
  carrito = inject(CarritoService);
  pedidos = inject(PedidosService);
  auth    = inject(AuthService);

  items$  = this.carrito.items$;
  perfil: UserProfile | null = null;
  pedidoRealizado = false;
  loading = false;

  async ngOnInit(): Promise<void> {
    const u = this.auth.currentUser;
    if (u) this.perfil = await this.auth.getPerfil(u.uid);
  }

  tieneVip(): boolean {
    return !!(this.perfil?.vip && new Date(this.perfil.vipExpira) >= new Date());
  }

  // El precio ya viene con descuento VIP aplicado desde promocion
  // Solo calculamos envío y total
  get total(): number { return this.carrito.total; }
  get envio(): number { return this.total >= 30 ? 0 : 15; }
  get totalFinal(): number { return this.total + this.envio; }

  quitar(id: any): void { this.carrito.quitar(id); }

  async confirmarPedido(): Promise<void> {
    const u = this.auth.currentUser;
    if (!u) return;
    this.loading = true;
    try {
      await this.pedidos.crearPedido({
        uid: u.uid,
        nombreUsuario: u.displayName ?? 'Usuario',
        emailUsuario: u.email ?? '',
        items: this.carrito.items,
        total: this.total,
        totalConDescuento: this.totalFinal,
        vipAplicado: this.tieneVip(),
        estado: 'pendiente',
        creadoEn: new Date().toISOString(),
      });
      this.carrito.limpiar();
      this.pedidoRealizado = true;
    } finally {
      this.loading = false;
    }
  }
}
