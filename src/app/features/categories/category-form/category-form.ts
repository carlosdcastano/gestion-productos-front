import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormField, FormRoot, form, maxLength, minLength, required } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { getErrorMessage } from '../../../core/utils/http-error';
import { CategoriesService } from '../categories.service';

/**
 * Sirve para crear (/categories/new) y editar (/categories/:id/edit).
 * `id` llega desde la URL gracias a withComponentInputBinding() en app.config.ts.
 */
@Component({
  selector: 'app-category-form',
  imports: [FormRoot, FormField, RouterLink],
  templateUrl: './category-form.html',
  styleUrl: './category-form.css',
})
export class CategoryForm implements OnInit {
  private readonly categoriesService = inject(CategoriesService);
  private readonly router = inject(Router);

  /** Parámetro de ruta :id (undefined cuando se está creando). */
  readonly id = input<string>();
  protected readonly isEdit = computed(() => !!this.id());

  private readonly model = signal({ name: '', description: '' });
  protected readonly error = signal<string | null>(null);
  protected readonly loadError = signal(false);

  protected readonly categoryForm = form(
    this.model,
    (path) => {
      required(path.name, { message: 'El nombre es obligatorio' });
      minLength(path.name, 2, { message: 'Mínimo 2 caracteres' });
      maxLength(path.name, 100, { message: 'Máximo 100 caracteres' });
      maxLength(path.description, 255, { message: 'Máximo 255 caracteres' });
    },
    {
      submission: {
        action: async () => {
          this.error.set(null);
          const { name, description } = this.model();
          const payload = { name, ...(description ? { description } : {}) };
          const id = this.id();

          try {
            await firstValueFrom(
              id ? this.categoriesService.update(id, payload) : this.categoriesService.create(payload),
            );
            await this.router.navigate(['/categories']);
          } catch (err) {
            this.error.set(getErrorMessage(err));
          }
        },
      },
    },
  );

  /** En modo edición, carga la categoría y rellena el formulario. */
  ngOnInit(): void {
    const id = this.id();
    if (!id) return;

    this.categoriesService.getById(id).subscribe({
      next: (category) =>
        this.model.set({ name: category.name, description: category.description ?? '' }),
      error: () => this.loadError.set(true),
    });
  }
}
