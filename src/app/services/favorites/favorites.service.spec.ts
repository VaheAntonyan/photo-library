import { describe, it, expect, beforeEach, vi, Mocked } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { FavoritesService } from './favorites.service';
import { LocalStorageService } from '../local-storage/local-storage.service';
import { Photo } from '../../models/photo.model';

const mockPhoto: Photo = {
  id: '0',
  url: 'https://picsum.photos/id/0/5000/3333',
  thumbnailUrl: 'https://picsum.photos/id/0/300/200',
  width: 5000,
  height: 3333,
};
const mockPhoto2: Photo = {
  id: '1',
  url: 'https://picsum.photos/id/1/5000/3333',
  thumbnailUrl: 'https://picsum.photos/id/1/300/200',
  width: 5000,
  height: 3333,
};

describe('FavoritesService', () => {
  let service: FavoritesService;
  let storageSpy: Mocked<LocalStorageService>;

  beforeEach(() => {
    storageSpy = {
      getItem: vi.fn(),
      setItem: vi.fn(),
      removeItem: vi.fn(),
    } as Mocked<LocalStorageService>;

    storageSpy.getItem.mockReturnValue(null);

    TestBed.configureTestingModule({
      providers: [FavoritesService, { provide: LocalStorageService, useValue: storageSpy }],
    });
    service = TestBed.inject(FavoritesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start with empty favorites', () => {
    expect(service.favorites()).toEqual([]);
  });

  it('should add a favorite', () => {
    service.addFavorite(mockPhoto);
    expect(service.favorites()).toContain(mockPhoto);
  });

  it('should not add a duplicate favorite', () => {
    service.addFavorite(mockPhoto);
    service.addFavorite(mockPhoto);
    expect(service.favorites().length).toBe(1);
  });

  it('should report isFavorite correctly', () => {
    expect(service.isFavorite('0')).toBe(false);
    service.addFavorite(mockPhoto);
    expect(service.isFavorite('0')).toBe(true);
  });

  it('should remove a favorite', () => {
    service.addFavorite(mockPhoto);
    service.removeFavorite('0');
    expect(service.favorites()).not.toContain(mockPhoto);
    expect(service.isFavorite('0')).toBe(false);
  });

  it('should persist to localStorage on add', () => {
    service.addFavorite(mockPhoto);
    TestBed.tick();
    expect(storageSpy.setItem).toHaveBeenCalled();
  });

  it('should persist to localStorage on remove', () => {
    service.addFavorite(mockPhoto);
    TestBed.tick();
    service.removeFavorite('1');
    TestBed.tick();
    expect(storageSpy.setItem).toHaveBeenCalledTimes(2);
  });

  it('should load favorites from localStorage on init', () => {
    storageSpy.getItem.mockReturnValue([mockPhoto]);
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [FavoritesService, { provide: LocalStorageService, useValue: storageSpy }],
    });
    const newService = TestBed.inject(FavoritesService);
    expect(newService.favorites()).toEqual([mockPhoto]);
  });

  it('should find photo by id', () => {
    service.addFavorite(mockPhoto);
    service.addFavorite(mockPhoto2);
    expect(service.getById('1')).toEqual(mockPhoto2);
  });

  it('should return undefined for unknown id', () => {
    expect(service.getById('999')).toBeUndefined();
  });
});
