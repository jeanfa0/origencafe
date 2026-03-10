import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AsyncPipe, SlicePipe, TitleCasePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../components/navbar/navbar';
import { AuthService, UserProfile } from '../../services/auth.service';
import { ProductosService, Producto } from '../../services/productos.service';
import { PedidosService, Pedido } from '../../services/pedidos.service';
import { UsuariosService } from '../../services/usuarios.service';
import { LeadsService, Lead } from '../../services/leads.service';
import { CarritoService } from '../../services/carrito.service';
import { Firestore, doc, updateDoc } from '@angular/fire/firestore';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NavbarComponent, RouterLink, AsyncPipe, SlicePipe, TitleCasePipe, DecimalPipe, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit, OnDestroy {
  auth      = inject(AuthService);
  prodSvc   = inject(ProductosService);
  pedSvc    = inject(PedidosService);
  usuSvc    = inject(UsuariosService);
  leadsSvc  = inject(LeadsService);
  carrito   = inject(CarritoService);
  firestore = inject(Firestore);

  user$   = this.auth.user$;
  perfil: UserProfile | null = null;
  esAdmin = false;

  // ADMIN
  productos: Producto[] = [];
  todosPedidos: Pedido[] = [];
  todosUsuarios: UserProfile[] = [];
  todosLeads: Lead[] = [];
  tabAdmin: 'pedidos' | 'productos' | 'usuarios' | 'leads' = 'pedidos';

  // USUARIO
  misPedidos: Pedido[] = [];
  filtroEstado: 'todos' | 'pendiente' | 'pagado' | 'cancelado' = 'todos';
  pedidoExpandido: string | null = null;
  tabUsuario: 'pedidos' | 'vip' | 'perfil' = 'pedidos';

  // Perfil editable
  editandoPerfil = false;
  nombreEdit = '';
  fotoEdit = '';
  guardandoPerfil = false;
  perfilGuardado = false;

  // Producto form
  mostrarFormProducto = false;
  editandoProducto: Producto | null = null;
  nuevoProducto: Partial<Producto> = this.initProducto();
  guardandoProducto = false;
  categorias = ['café', 'accesorios', 'galletas', 'suscripción', 'otros'];

  lotesVip = [
    { nombre: 'Geisha Natural Anaerobic', origen: 'Jaén, Cajamarca', precio: 89, sca: 92, stock: 8,
      imagen: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300&q=80' },
    { nombre: 'Bourbon Amarillo Honey', origen: 'Villa Rica, Pasco', precio: 65, sca: 88, stock: 15,
      imagen: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&q=80' },
    { nombre: 'Pacamara Washed', origen: 'San Ignacio, Cajamarca', precio: 72, sca: 90, stock: 5,
      imagen: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=300&q=80' },
  ];

  private subs: Subscription[] = [];

  initProducto(): Partial<Producto> {
    return { nombre: '', categoria: 'café', descripcion: '', precio: 0, imagen: '', disponible: true, creadoEn: '' };
  }

  async ngOnInit(): Promise<void> {
    const u = this.auth.currentUser;
    if (!u) return;
    this.perfil = await this.auth.getPerfil(u.uid);
    this.esAdmin = this.perfil?.rol === 'admin' || u.email === 'f@gmail.com';
    this.nombreEdit = this.perfil?.nombre ?? '';
    this.fotoEdit   = this.perfil?.foto   ?? '';

    if (this.esAdmin) {
      this.subs.push(this.prodSvc.getProductos().subscribe(p => this.productos = p));
      this.subs.push(this.pedSvc.getTodosPedidos().subscribe(p => this.todosPedidos = p));
      this.subs.push(this.usuSvc.getTodosUsuarios().subscribe(u => this.todosUsuarios = u));
      this.subs.push(this.leadsSvc.getTodosLeads().subscribe(l => this.todosLeads = l));
    } else {
      this.subs.push(this.pedSvc.getPedidosUsuario(u.uid).subscribe(p => this.misPedidos = p));
    }
  }

  ngOnDestroy(): void { this.subs.forEach(s => s.unsubscribe()); }

  async guardarPerfil(): Promise<void> {
    if (!this.perfil) return;
    this.guardandoPerfil = true;
    try {
      await updateDoc(doc(this.firestore, 'usuarios', this.perfil.uid), {
        nombre: this.nombreEdit, foto: this.fotoEdit,
      });
      this.perfil.nombre = this.nombreEdit;
      this.perfil.foto   = this.fotoEdit;
      this.editandoPerfil = false;
      this.perfilGuardado = true;
      setTimeout(() => this.perfilGuardado = false, 3000);
    } finally { this.guardandoPerfil = false; }
  }

  get pedidosFiltrados(): Pedido[] {
    if (this.filtroEstado === 'todos') return this.misPedidos;
    return this.misPedidos.filter(p => p.estado === this.filtroEstado);
  }

  togglePedido(id: string): void {
    this.pedidoExpandido = this.pedidoExpandido === id ? null : id;
  }

  repetirPedido(pedido: Pedido): void {
    pedido.items.forEach(item => this.carrito.agregar(item));
  }

  abrirFormProducto(p?: Producto): void {
    this.editandoProducto = p ?? null;
    this.nuevoProducto = p ? { ...p } : this.initProducto();
    this.mostrarFormProducto = true;
  }
  cerrarForm(): void { this.mostrarFormProducto = false; this.editandoProducto = null; }

  async guardarProducto(): Promise<void> {
    if (!this.nuevoProducto.nombre || !this.nuevoProducto.precio) return;
    this.guardandoProducto = true;
    try {
      if (this.editandoProducto?.id) {
        await this.prodSvc.actualizar(this.editandoProducto.id, this.nuevoProducto);
      } else {
        await this.prodSvc.agregar({ ...this.nuevoProducto, creadoEn: new Date().toISOString() } as Producto);
      }
      this.cerrarForm();
    } finally { this.guardandoProducto = false; }
  }

  async eliminarProducto(id: string): Promise<void> {
    if (confirm('¿Eliminar este producto?')) await this.prodSvc.eliminar(id);
  }

  async toggleDisponible(p: Producto): Promise<void> {
    if (p.id) await this.prodSvc.actualizar(p.id, { disponible: !p.disponible });
  }

  async marcarPagado(id: string): Promise<void>  { await this.pedSvc.marcarPagado(id); }
  async cancelarPedido(id: string): Promise<void> { await this.pedSvc.cancelarPedido(id); }

  async toggleVip(u: UserProfile): Promise<void> {
    await this.usuSvc.toggleVip(u.uid, !u.vip, 1);
  }

  get pedidosPendientes(): Pedido[]    { return this.todosPedidos.filter(p => p.estado === 'pendiente'); }
  get totalIngresos(): number          { return this.todosPedidos.filter(p => p.estado === 'pagado').reduce((a, p) => a + (p.totalConDescuento ?? p.total), 0); }
  get usuariosVip(): number            { return this.todosUsuarios.filter(u => u.vip).length; }
  get leadsNuevos(): number            { return this.todosLeads.filter(l => l.estado === 'nuevo').length; }
  get misPedidosPendientes(): Pedido[] { return this.misPedidos.filter(p => p.estado === 'pendiente'); }
  get pedidosPagados(): number         { return this.misPedidos.filter(p => p.estado === 'pagado').length; }
  get totalGastado(): number           { return this.misPedidos.filter(p => p.estado === 'pagado').reduce((a, p) => a + (p.totalConDescuento ?? p.total), 0); }

  get vipActivo(): boolean {
    return !!(this.perfil?.vip && this.perfil.vipExpira && new Date(this.perfil.vipExpira) >= new Date());
  }

  get diasRestantesVip(): number {
    if (!this.perfil?.vipExpira) return 0;
    const diff = new Date(this.perfil.vipExpira).getTime() - new Date().getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }

  get progresoVip(): number {
    return Math.min(100, Math.round((this.diasRestantesVip / 180) * 100));
  }

  get ahorroTotal(): number {
    return this.misPedidos
      .filter(p => p.vipAplicado && p.estado === 'pagado')
      .reduce((acc, p) => {
        const pagado = p.totalConDescuento ?? p.total;
        // Si hay diferencia real la usamos, si no calculamos el 20% implícito
        const ahorro = p.total > pagado
          ? Math.round(p.total - pagado)
          : Math.round(pagado * 0.25);
        return acc + ahorro;
      }, 0);
  }

  get progresoEnvioGratis(): number {
    return Math.min(100, Math.round((this.carrito.total / 30) * 100));
  }

  get faltaParaEnvioGratis(): number {
    return Math.max(0, 30 - this.carrito.total);
  }

  // ✅ GETTER CORREGIDO — sin regex ni parseInt en el HTML
  get nivelCatador(): { nivel: string; icono: string; color: string; colorBg: string; colorRgb: string; siguiente: string; progreso: number; pedidosNecesarios: number } {
    const total = this.pedidosPagados;
    if (total >= 10) return { nivel: 'Maestro Tostador', icono: '🏆', color: '#e8a94d', colorBg: 'rgba(232,169,77,0.12)', colorRgb: '232,169,77', siguiente: '', progreso: 100, pedidosNecesarios: 0 };
    if (total >= 5)  return { nivel: 'Coffee Lover',     icono: '☕', color: '#c47d3e', colorBg: 'rgba(196,125,62,0.1)',   colorRgb: '196,125,62', siguiente: 'Maestro Tostador', progreso: (total - 5) / 5 * 100, pedidosNecesarios: 10 - total };
    return                  { nivel: 'Amateur',          icono: '🌱', color: '#16a34a', colorBg: 'rgba(22,163,74,0.1)',    colorRgb: '22,163,74',  siguiente: 'Coffee Lover',     progreso: total / 5 * 100,           pedidosNecesarios: 5 - total };
  }

  get seguimientoEtapas(): { nombre: string; icono: string }[] {
    return [
      { nombre: 'Tostando',    icono: '🔥' },
      { nombre: 'Empaquetando',icono: '📦' },
      { nombre: 'En camino',   icono: '🚚' },
      { nombre: 'Entregado',   icono: '✅' },
    ];
  }

  get seguimientoEtapaActual(): number {
    return this.misPedidos.find(p => p.estado === 'pendiente') ? 1 : -1;
  }

  logout(): void { this.auth.logout(); }
}
