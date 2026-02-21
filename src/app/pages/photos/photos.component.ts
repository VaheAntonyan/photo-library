import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { PhotoService } from '../../services/photo/photo.service';
import { FavoritesService } from '../../services/favorites/favorites.service';
import { Photo } from '../../models/photo.model';
import { PhotoCardComponent } from '../../components/photo-card/photo-card.component';
import { LoaderComponent } from '../../components/loader/loader.component';
import { InfiniteScrollDirective } from '../../directives/infinite-scroll.directive';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-photos',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PhotoCardComponent, LoaderComponent, InfiniteScrollDirective, MatSnackBarModule],
  templateUrl: './photos.component.html',
  styleUrl: './photos.component.scss',
})
export class PhotosComponent implements OnInit {
  private readonly photoService = inject(PhotoService);
  private readonly favoritesService = inject(FavoritesService);
  private readonly snackBar = inject(MatSnackBar);

  readonly photos = signal<Photo[]>([]);
  readonly loading = signal(false);

  private page = 1;

  ngOnInit(): void {
    this.loadMore();
  }

  loadMore(): void {
    if (this.loading()) return;

    this.loading.set(true);
    this.photoService
      .getPhotos(this.page)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (batch) => {
          this.photos.update((all) => [...all, ...batch]);
          this.page++;
        },
      });
  }

  onPhotoClick(photo: Photo): void {
    if (this.favoritesService.isFavorite(photo.id)) {
      this.snackBar.open('Already in Favorites', 'OK', {
        duration: 2000,
        panelClass: ['snackbar-info'],
      });
    } else {
      this.favoritesService.addFavorite(photo);
      this.snackBar.open('Added to Favorites ❤️', 'DONE', {
        duration: 2000,
        panelClass: ['snackbar-success'],
      });
    }
  }
}
