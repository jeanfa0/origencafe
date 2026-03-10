import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, doc, updateDoc, query, orderBy } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { UserProfile } from './auth.service';

@Injectable({ providedIn: 'root' })
export class UsuariosService {
  private firestore = inject(Firestore);
  private col = collection(this.firestore, 'usuarios');

  getTodosUsuarios(): Observable<UserProfile[]> {
    const q = query(this.col, orderBy('fechaRegistro', 'desc'));
    return collectionData(q, { idField: 'uid' }) as Observable<UserProfile[]>;
  }

  async toggleVip(uid: string, vip: boolean, meses: number = 1): Promise<void> {
    const expira = new Date();
    if (vip) expira.setMonth(expira.getMonth() + meses);
    await updateDoc(doc(this.firestore, 'usuarios', uid), {
      vip,
      vipExpira: vip ? expira.toISOString().split('T')[0] : ''
    });
  }
}
