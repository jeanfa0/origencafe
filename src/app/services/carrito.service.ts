import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ProductoCarrito {
  id: number;
  nombre: string;
  precio: number;
  imagen: string;
  cantidad: number;
  origen?: string;
}

@Injectable({ providedIn: 'root' })
export class CarritoService {
  private itemsSubject = new BehaviorSubject<ProductoCarrito[]>([]);
  items$ = this.itemsSubject.asObservable();

  get items(): ProductoCarrito[] {
    return this.itemsSubject.getValue();
  }

  agregar(producto: Omit<ProductoCarrito, 'cantidad'>): void {
    const items = this.items;
    const existente = items.find(i => i.id === producto.id);
    if (existente) {
      this.itemsSubject.next(
        items.map(i => i.id === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i)
      );
    } else {
      this.itemsSubject.next([...items, { ...producto, cantidad: 1 }]);
    }
  }

  quitar(id: number): void {
    this.itemsSubject.next(this.items.filter(i => i.id !== id));
  }

  actualizarCantidad(id: number, cantidad: number): void {
    if (cantidad <= 0) { this.quitar(id); return; }
    this.itemsSubject.next(
      this.items.map(i => i.id === id ? { ...i, cantidad } : i)
    );
  }

  limpiar(): void {
    this.itemsSubject.next([]);
  }

  get total(): number {
    return this.items.reduce((sum, i) => sum + i.precio * i.cantidad, 0);
  }

  get totalItems(): number {
    return this.items.reduce((sum, i) => sum + i.cantidad, 0);
  }
}
