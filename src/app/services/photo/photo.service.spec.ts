import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { PhotoService } from './photo.service';

describe('PhotoService', () => {
  let service: PhotoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PhotoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return 24 photos per page', async () => {
    service.getPhotos(1).subscribe((photos) => {
      expect(photos.length).toBe(24);
    });
  });

  it('should return photos with valid picsum URLs', async () => {
    service.getPhotos(1).subscribe((photos) => {
      expect(photos.every((photo) => photo.url.startsWith('https://picsum.photos/id/'))).toBe(true);
    });
  });

  it('should have unique ids within a page', async () => {
    service.getPhotos(1).subscribe((photos) => {
      const ids = photos.map((photo) => photo.id);
      expect(new Set(ids).size).toBe(ids.length);
    });
  });
});
