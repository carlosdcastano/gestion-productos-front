import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormField, FormRoot, email, form, minLength, required } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { getErrorMessage } from '../../../core/utils/http-error';

@Component({
  selector: 'app-register',
  imports: [FormRoot, FormField, RouterLink],
  templateUrl: './register.html',
  styleUrl: '../auth.css',
})
export class Register {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  private readonly model = signal({ name: '', email: '', password: '' });
  protected readonly error = signal<string | null>(null);

  protected readonly registerForm = form(
    this.model,
    (path) => {
      required(path.name, { message: 'El nombre es obligatorio' });
      minLength(path.name, 2, { message: 'Mínimo 2 caracteres' });
      required(path.email, { message: 'El correo es obligatorio' });
      email(path.email, { message: 'Ingresa un correo válido' });
      required(path.password, { message: 'La contraseña es obligatoria' });
      minLength(path.password, 6, { message: 'Mínimo 6 caracteres' });
    },
    {
      submission: {
        action: async () => {
          this.error.set(null);
          try {
            await firstValueFrom(this.auth.register(this.model()));
            await this.router.navigate(['/']);
          } catch (err) {
            this.error.set(getErrorMessage(err));
          }
        },
      },
    },
  );
}
