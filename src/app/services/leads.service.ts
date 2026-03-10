import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, query, orderBy } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface Lead {
  id?: string;
  nombre: string;
  email: string;
  mensaje?: string;
  fecha: string;
  estado: 'nuevo' | 'contactado';
}

@Injectable({ providedIn: 'root' })
export class LeadsService {
  private firestore = inject(Firestore);
  private col = collection(this.firestore, 'leads');

  async guardarLead(lead: Omit<Lead, 'id'>): Promise<void> {
    await addDoc(this.col, lead);
  }

  getTodosLeads(): Observable<Lead[]> {
    const q = query(this.col, orderBy('fecha', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<Lead[]>;
  }
}
