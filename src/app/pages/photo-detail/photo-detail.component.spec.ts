import { describe, it, expect, beforeEach, vi, Mocked } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PhotoDetailComponent } from './photo-detail.component';
import { FavoritesService } from '../../services/favorites/favorites.service';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { signal } from '@angular/core';
import { of } from 'rxjs';
import { ParamMap } from '@angular/router';
import { Photo } from '../../models/photo.model';
import { provideRouter } from '@angular/router';

const mockPhoto: Photo = {
  id: '0',
  url: 'https://picsum.photos/id/0/5000/3333',
  thumbnailUrl: 'https://picsum.photos/id/0/300/200',
  width: 5000,
  height: 3333,
};

function makeParamMap(id: string): ParamMap {
  return {
    get: (key: string) => (key === 'id' ? id : null),
    has: (key: string) => key === 'id',
    getAll: () => [],
    keys: ['id'],
  };
}

describe('PhotoDetailComponent', () => {
  let fixture: ComponentFixture<PhotoDetailComponent>;
  let favoritesServiceStub: Partial<FavoritesService>;
  let routerSpy: Mocked<Router>;

  beforeEach(async () => {
    routerSpy = {
      navigate: vi.fn(),
    } as unknown as Mocked<Router>;

    favoritesServiceStub = {
      favorites: signal([mockPhoto]),
      getById: (id: string) => (id === mockPhoto.id ? mockPhoto : undefined),
      removeFavorite: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [PhotoDetailComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(makeParamMap(mockPhoto.id)) },
        },
        { provide: FavoritesService, useValue: favoritesServiceStub },
        { provide: Router, useValue: routerSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PhotoDetailComponent);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the photo', () => {
    const img: HTMLImageElement = fixture.nativeElement.querySelector('img');
    expect(img).toBeTruthy();
    expect(img.src).toContain('id/0');
  });

  it('should call removeFavorite and navigate on remove button click', () => {
    fixture.componentInstance.removeFromFavorites();
    expect(favoritesServiceStub.removeFavorite).toHaveBeenCalledWith(mockPhoto.id);
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/favorites']);
  });

  it('should show not-found state for unknown photo', async () => {
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [PhotoDetailComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(makeParamMap('999')) },
        },
        {
          provide: FavoritesService,
          useValue: { ...favoritesServiceStub, getById: () => undefined },
        },
        { provide: Router, useValue: routerSpy },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(PhotoDetailComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Photo not found');
  });
});
