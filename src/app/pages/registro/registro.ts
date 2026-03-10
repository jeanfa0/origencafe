import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FooterComponent } from '../../components/footer/footer';
import { NavbarComponent } from '../../components/navbar/navbar';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [NavbarComponent, FooterComponent, RouterLink, ReactiveFormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class RegistroComponent {
  private fb = inject(FormBuilder);
  auth       = inject(AuthService);

  form: FormGroup = this.fb.group({
    nombre:   ['', [Validators.required, Validators.minLength(2)]],
    email:    ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmar:['', Validators.required],
    terminos: [false, Validators.requiredTrue],
  }, { validators: this.passwordMatch });

  loading       = false;
  loadingGoogle = false;
  error         = '';
  showPass      = false;

  private passwordMatch(group: AbstractControl) {
    const p = group.get('password')?.value;
    const c = group.get('confirmar')?.value;
    return p === c ? null : { mismatch: true };
  }

  async onSubmit(): Promise<void> {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    this.error   = '';
    try {
      await this.auth.registrar(
        this.form.value.nombre,
        this.form.value.email,
        this.form.value.password
      );
    } catch (e: any) {
      this.error = this.getErrorMsg(e.code);
    } finally {
      this.loading = false;
    }
  }

  async registroGoogle(): Promise<void> {
    this.loadingGoogle = true;
    this.error         = '';
    try {
      await this.auth.loginConGoogle();
    } catch (e: any) {
      this.error = 'No se pudo registrar con Google. Intenta de nuevo.';
    } finally {
      this.loadingGoogle = false;
    }
  }

  private getErrorMsg(code: string): string {
    const msgs: Record<string, string> = {
      'auth/email-already-in-use': 'Ya existe una cuenta con ese correo.',
      'auth/weak-password':        'La contraseña debe tener al menos 6 caracteres.',
      'auth/invalid-email':        'El correo no es válido.',
    };
    return msgs[code] ?? 'Error al crear la cuenta. Inténtalo de nuevo.';
  }

  get nombre()    { return this.form.get('nombre')!; }
  get email()     { return this.form.get('email')!; }
  get password()  { return this.form.get('password')!; }
  get confirmar() { return this.form.get('confirmar')!; }
  get terminos()  { return this.form.get('terminos')!; }
}
