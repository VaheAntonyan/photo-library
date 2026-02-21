import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { Photo } from '../../models/photo.model';
import { MatRippleModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { FavoritesService } from '../../services/favorites/favorites.service';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-photo-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatRippleModule, MatIconModule, NgOptimizedImage],
  templateUrl: './photo-card.component.html',
  styleUrl: './photo-card.component.scss',
})
export class PhotoCardComponent {
  private readonly favoritesService = inject(FavoritesService);

  readonly photo = input.required<Photo>();
  readonly actionLabel = input<string>('add to favorites');
  readonly overlayIcon = input<string>('favorite');

  readonly isFavorite = computed(
    () => this.overlayIcon() === 'favorite' && this.favoritesService.isFavorite(this.photo().id),
  );

  readonly cardClick = output<Photo>();
}
