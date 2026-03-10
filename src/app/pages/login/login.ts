import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FooterComponent } from '../../components/footer/footer';
import { NavbarComponent } from '../../components/navbar/navbar';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [NavbarComponent, FooterComponent, RouterLink, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  private fb   = inject(FormBuilder);
  auth         = inject(AuthService);

  form: FormGroup = this.fb.group({
    email:    ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  loading       = false;
  loadingGoogle = false;
  error         = '';
  showPassword  = false;

  async onSubmit(): Promise<void> {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    this.error   = '';
    try {
      await this.auth.login(this.form.value.email, this.form.value.password);
    } catch (e: any) {
      this.error = this.getErrorMsg(e.code);
    } finally {
      this.loading = false;
    }
  }

  async loginGoogle(): Promise<void> {
    this.loadingGoogle = true;
    this.error         = '';
    try {
      await this.auth.loginConGoogle();
    } catch (e: any) {
      this.error = 'No se pudo iniciar sesión con Google. Intenta de nuevo.';
    } finally {
      this.loadingGoogle = false;
    }
  }

  private getErrorMsg(code: string): string {
    const msgs: Record<string, string> = {
      'auth/user-not-found':    'No existe una cuenta con ese correo.',
      'auth/wrong-password':    'Contraseña incorrecta.',
      'auth/invalid-credential':'Credenciales inválidas. Verifica tu email y contraseña.',
      'auth/too-many-requests': 'Demasiados intentos. Intenta más tarde.',
    };
    return msgs[code] ?? 'Error al iniciar sesión. Inténtalo de nuevo.';
  }

  get email()    { return this.form.get('email')!; }
  get password() { return this.form.get('password')!; }
}
