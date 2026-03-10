import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, addDoc, updateDoc, deleteDoc, doc, query, orderBy } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface Producto {
  id?: string;
  nombre: string;
  categoria: string;
  descripcion: string;
  precio: number;
  imagen: string;
  notas?: string[];
  origen?: string;
  proceso?: string;
  puntuacion?: number;
  badge?: string;
  precioBefore?: number;
  disponible: boolean;
  creadoEn: string;
}

@Injectable({ providedIn: 'root' })
export class ProductosService {
  private firestore = inject(Firestore);
  private col = collection(this.firestore, 'productos');

  getProductos(): Observable<Producto[]> {
    const q = query(this.col, orderBy('creadoEn', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<Producto[]>;
  }

  async agregar(p: Omit<Producto, 'id'>): Promise<void> {
    await addDoc(this.col, p);
  }

  async actualizar(id: string, datos: Partial<Producto>): Promise<void> {
    await updateDoc(doc(this.firestore, 'productos', id), datos);
  }

  async eliminar(id: string): Promise<void> {
    await deleteDoc(doc(this.firestore, 'productos', id));
  }
}
