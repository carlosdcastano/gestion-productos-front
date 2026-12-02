import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormField, FormRoot, email, form, minLength, required } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { getErrorMessage } from '../../../core/utils/http-error';

@Component({
  selector: 'app-login',
  imports: [FormRoot, FormField, RouterLink],
  templateUrl: './login.html',
  styleUrl: '../auth.css',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  // El modelo es la fuente de verdad; el formulario es una "vista" sobre él.
  private readonly model = signal({ email: '', password: '' });
  protected readonly error = signal<string | null>(null);

  protected readonly loginForm = form(
    this.model,
    (path) => {
      required(path.email, { message: 'El correo es obligatorio' });
      email(path.email, { message: 'Ingresa un correo válido' });
      required(path.password, { message: 'La contraseña es obligatoria' });
      minLength(path.password, 6, { message: 'Mínimo 6 caracteres' });
    },
    {
      // Solo se ejecuta si el formulario es válido.
      submission: {
        action: async () => {
          this.error.set(null);
          try {
            await firstValueFrom(this.auth.login(this.model()));
            await this.router.navigate(['/']);
          } catch (err) {
            this.error.set(getErrorMessage(err));
          }
        },
      },
    },
  );
}
