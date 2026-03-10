import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, addDoc, updateDoc,
         doc, query, where, orderBy } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { ProductoCarrito } from './carrito.service';

export interface Pedido {
  id?: string;
  uid: string;
  nombreUsuario: string;
  emailUsuario: string;
  items: ProductoCarrito[];
  total: number;
  totalConDescuento?: number;
  vipAplicado: boolean;
  estado: 'pendiente' | 'pagado' | 'cancelado';
  creadoEn: string;
}

@Injectable({ providedIn: 'root' })
export class PedidosService {
  private firestore = inject(Firestore);
  private col = collection(this.firestore, 'pedidos');

  async crearPedido(pedido: Omit<Pedido, 'id'>): Promise<void> {
    await addDoc(this.col, pedido);
  }

  getPedidosUsuario(uid: string): Observable<Pedido[]> {
    const q = query(this.col, where('uid', '==', uid), orderBy('creadoEn', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<Pedido[]>;
  }

  getTodosPedidos(): Observable<Pedido[]> {
    const q = query(this.col, orderBy('creadoEn', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<Pedido[]>;
  }

  async marcarPagado(id: string): Promise<void> {
    await updateDoc(doc(this.firestore, 'pedidos', id), { estado: 'pagado' });
  }

  async cancelarPedido(id: string): Promise<void> {
    await updateDoc(doc(this.firestore, 'pedidos', id), { estado: 'cancelado' });
  }
}
