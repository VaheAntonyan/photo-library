import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { FavoritesService } from '../../services/favorites/favorites.service';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-photo-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButtonModule, MatIconModule, NgOptimizedImage],
  templateUrl: './photo-detail.component.html',
  styleUrl: './photo-detail.component.scss',
})
export class PhotoDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly favoritesService = inject(FavoritesService);

  private readonly id = toSignal(this.route.paramMap.pipe(map((p) => p.get('id') ?? '')));

  readonly photo = computed(() => {
    const id = this.id();
    return id ? this.favoritesService.getById(id) : undefined;
  });

  removeFromFavorites(): void {
    const id = this.id();
    if (id) {
      this.favoritesService.removeFavorite(id);
    }
    this.router.navigate(['/favorites']);
  }

  goBack(): void {
    this.router.navigate(['/favorites']);
  }
}
