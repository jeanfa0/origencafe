import { Injectable, inject } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
         signOut, user, updateProfile, GoogleAuthProvider, signInWithPopup } from '@angular/fire/auth';
import { Firestore, doc, setDoc, getDoc, updateDoc } from '@angular/fire/firestore';
import { Router } from '@angular/router';

export interface UserProfile {
  uid: string;
  nombre: string;
  email: string;
  foto?: string;
  proveedor: string;
  rol: 'admin' | 'usuario';
  vip: boolean;
  vipExpira: string;
  vipGratisUsado?: boolean;
  fechaRegistro: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private auth      = inject(Auth);
  private firestore = inject(Firestore);
  private router    = inject(Router);

  readonly ADMIN_EMAIL = 'f@gmail.com';

  user$ = user(this.auth);

  async registrar(nombre: string, email: string, password: string): Promise<void> {
    const cred = await createUserWithEmailAndPassword(this.auth, email, password);
    await updateProfile(cred.user, { displayName: nombre });
    // 2 meses gratis VIP
    const vipExpira = new Date();
    vipExpira.setMonth(vipExpira.getMonth() + 6);
    await this.guardarPerfil({
      uid: cred.user.uid,
      nombre,
      email,
      foto: '',
      proveedor: 'email',
      rol: 'usuario',
      vip: true,
      vipExpira: vipExpira.toISOString().split('T')[0],
      vipGratisUsado: true,
      fechaRegistro: new Date().toISOString().split('T')[0],
    });
    this.router.navigate(['/dashboard']);
  }

  async login(email: string, password: string): Promise<void> {
    await signInWithEmailAndPassword(this.auth, email, password);
    this.router.navigate(['/dashboard']);
  }

  async loginConGoogle(): Promise<void> {
    const provider = new GoogleAuthProvider();
    const cred = await signInWithPopup(this.auth, provider);
    const u = cred.user;
    const existe = await getDoc(doc(this.firestore, 'usuarios', u.uid));
    if (!existe.exists()) {
      const vipExpira = new Date();
      vipExpira.setMonth(vipExpira.getMonth() + 2);
      await this.guardarPerfil({
        uid: u.uid,
        nombre: u.displayName ?? 'Usuario Google',
        email: u.email ?? '',
        foto: u.photoURL ?? '',
        proveedor: 'google',
        rol: 'usuario',
        vip: true,
        vipExpira: vipExpira.toISOString().split('T')[0],
        vipGratisUsado: true,
        fechaRegistro: new Date().toISOString().split('T')[0],
      });
    }
    this.router.navigate(['/dashboard']);
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
    this.router.navigate(['/login']);
  }

  async guardarPerfil(perfil: UserProfile): Promise<void> {
    await setDoc(doc(this.firestore, 'usuarios', perfil.uid), perfil);
  }

  async getPerfil(uid: string): Promise<UserProfile | null> {
    const snap = await getDoc(doc(this.firestore, 'usuarios', uid));
    return snap.exists() ? (snap.data() as UserProfile) : null;
  }

  async actualizarVip(uid: string, vip: boolean, meses: number = 1): Promise<void> {
    const expira = new Date();
    expira.setMonth(expira.getMonth() + meses);
    await updateDoc(doc(this.firestore, 'usuarios', uid), {
      vip,
      vipExpira: expira.toISOString().split('T')[0]
    });
  }

  get currentUser() { return this.auth.currentUser; }
}
