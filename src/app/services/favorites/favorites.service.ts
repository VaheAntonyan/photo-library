import { computed, effect, inject, Injectable, signal, Signal } from '@angular/core';
import { Photo } from '../../models/photo.model';
import { LocalStorageService } from '../local-storage/local-storage.service';

const STORAGE_KEY = 'xm-photo-library-favorites';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly storage = inject(LocalStorageService);
  private readonly _favorites = signal<Photo[]>(this.storage.getItem<Photo[]>(STORAGE_KEY) ?? []);

  readonly favorites: Signal<Photo[]> = this._favorites.asReadonly();

  readonly favoriteIds = computed(() => new Set(this._favorites().map((p) => p.id)));

  constructor() {
    effect(() => {
      this.storage.setItem(STORAGE_KEY, this.favorites());
    });
  }

  isFavorite(id: string): boolean {
    return this.favoriteIds().has(id);
  }

  addFavorite(photo: Photo): void {
    if (this.isFavorite(photo.id)) return;
    this._favorites.update((list) => {
      return [...list, photo];
    });
  }

  removeFavorite(id: string): void {
    this._favorites.update((list) => {
      return list.filter((p) => p.id !== id);
    });
  }

  getById(id: string): Photo | undefined {
    return this._favorites().find((p) => p.id === id);
  }
}
