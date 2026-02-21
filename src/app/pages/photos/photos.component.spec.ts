import { describe, it, expect, beforeEach, vi, Mocked } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PhotosComponent } from './photos.component';
import { PhotoService } from '../../services/photo/photo.service';
import { FavoritesService } from '../../services/favorites/favorites.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of } from 'rxjs';
import { Photo } from '../../models/photo.model';
import { provideRouter } from '@angular/router';

const makeMockPhoto = (id: string): Photo => ({
  id,
  url: `https://picsum.photos/id/${id}/300/200`,
  thumbnailUrl: `https://picsum.photos/id/${id}/300/200`,
  width: 200,
  height: 300,
});

const mockPhotos = Array.from({ length: 24 }, (_, i) => makeMockPhoto(`${i}`));

describe('PhotosComponent', () => {
  let fixture: ComponentFixture<PhotosComponent>;
  let photoServiceSpy: Mocked<PhotoService>;
  let favoritesServiceSpy: Mocked<FavoritesService>;
  let snackBarSpy: Mocked<MatSnackBar>;

  beforeEach(async () => {
    photoServiceSpy = {
      getPhotos: vi.fn(),
    } as unknown as Mocked<PhotoService>;
    favoritesServiceSpy = {
      addFavorite: vi.fn(),
      isFavorite: vi.fn(),
    } as unknown as Mocked<FavoritesService>;
    snackBarSpy = {
      open: vi.fn(),
    } as unknown as Mocked<MatSnackBar>;

    photoServiceSpy.getPhotos.mockReturnValue(of(mockPhotos));
    favoritesServiceSpy.isFavorite.mockReturnValue(false);

    await TestBed.configureTestingModule({
      imports: [PhotosComponent],
      providers: [
        provideRouter([]),
        { provide: PhotoService, useValue: photoServiceSpy },
        { provide: FavoritesService, useValue: favoritesServiceSpy },
        { provide: MatSnackBar, useValue: snackBarSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PhotosComponent);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should load photos on init', async () => {
    expect(fixture.componentInstance.photos().length).toBe(24);
  });

  it('should show photo cards after loading', async () => {
    const cards = fixture.nativeElement.querySelectorAll('app-photo-card');
    expect(cards.length).toBe(24);
  });

  it('should call addFavorite when photo is clicked', async () => {
    fixture.componentInstance.onPhotoClick(mockPhotos[0]);
    expect(favoritesServiceSpy.addFavorite).toHaveBeenCalledWith(mockPhotos[0]);
  });

  it('should not add a photo already in favorites', async () => {
    favoritesServiceSpy.isFavorite.mockReturnValue(true);
    fixture.componentInstance.onPhotoClick(mockPhotos[0]);
    expect(favoritesServiceSpy.addFavorite).not.toHaveBeenCalled();
  });
});
