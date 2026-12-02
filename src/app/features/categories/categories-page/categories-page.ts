import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Category } from '../category.model';
import { AuthService } from '../../../core/services/auth.service';
import { getErrorMessage } from '../../../core/utils/http-error';
import { CategoriesService } from '../categories.service';

@Component({
  selector: 'app-categories-page',
  imports: [RouterLink],
  templateUrl: './categories-page.html',
  styleUrl: './categories-page.css',
})
export class CategoriesPage implements OnInit {
  private readonly categoriesService = inject(CategoriesService);
  protected readonly auth = inject(AuthService);

  protected readonly categories = signal<Category[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.load();
  }

  protected load(): void {
    this.loading.set(true);
    this.error.set(null);

    this.categoriesService.getAll().subscribe({
      next: (unacosa) => {
        this.categories.set(unacosa);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(getErrorMessage(err, 'No se pudieron cargar las categorías'));
        this.loading.set(false);
      },
    });
  }

  protected remove(category: Category): void {
    if (!confirm(`¿Eliminar la categoría "${category.name}"?`)) return;
    this.error.set(null);

    this.categoriesService.remove(category.id).subscribe({
      next: () => this.load(),
      error: (err) =>
        this.error.set(getErrorMessage(err, 'No se pudo eliminar. ¿Tiene productos asociados?')),
    });
  }
}
