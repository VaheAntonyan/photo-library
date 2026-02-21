import { describe, it, expect, beforeEach, vi, Mocked } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { FavoritesComponent } from './favorites.component';
import { FavoritesService } from '../../services/favorites/favorites.service';
import { Router } from '@angular/router';
import { signal } from '@angular/core';
import { Photo } from '../../models/photo.model';
import { provideRouter } from '@angular/router';

const mockPhoto: Photo = {
  id: '0',
  url: 'https://picsum.photos/id/0/5000/3333',
  thumbnailUrl: 'https://picsum.photos/id/0/300/200',
  width: 5000,
  height: 3333,
};

describe('FavoritesComponent', () => {
  let favoritesServiceStub: Partial<FavoritesService>;
  let routerSpy: Mocked<Router>;

  beforeEach(async () => {
    routerSpy = {
      navigate: vi.fn(),
    } as unknown as Mocked<Router>;

    favoritesServiceStub = {
      favorites: signal([mockPhoto]),
    };

    await TestBed.configureTestingModule({
      imports: [FavoritesComponent],
      providers: [
        provideRouter([]),
        { provide: FavoritesService, useValue: favoritesServiceStub },
        {
          provide: Router,
          useValue: routerSpy,
        },
      ],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(FavoritesComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render favorite photo cards', () => {
    const fixture = TestBed.createComponent(FavoritesComponent);
    fixture.detectChanges();
    const cards = fixture.nativeElement.querySelectorAll('app-photo-card');
    expect(cards.length).toBe(1);
  });

  it('should navigate to detail page on card click', () => {
    const fixture = TestBed.createComponent(FavoritesComponent);
    fixture.detectChanges();
    fixture.componentInstance.onPhotoClick(mockPhoto);
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/photos', '0']);
  });

  it('should show empty state when no favorites', async () => {
    favoritesServiceStub = { favorites: signal([]) };
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [FavoritesComponent],
      providers: [
        provideRouter([]),
        { provide: FavoritesService, useValue: favoritesServiceStub },
        { provide: Router, useValue: routerSpy },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(FavoritesComponent);
    fixture.detectChanges();
    const empty = fixture.nativeElement.querySelector('p');
    expect(empty?.textContent).toContain('No favorites yet');
  });
});
