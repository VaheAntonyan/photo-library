import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { LocalStorageService } from './local-storage.service';

describe('LocalStorageService', () => {
  let service: LocalStorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LocalStorageService);
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return null for a missing key', () => {
    expect(service.getItem('non-existent')).toBeNull();
  });

  it('should store and retrieve a value', () => {
    service.setItem('key', { foo: 'bar' });
    expect(service.getItem<{ foo: string }>('key')).toEqual({ foo: 'bar' });
  });

  it('should return null for corrupted JSON', () => {
    localStorage.setItem('bad', '{not valid json}');
    expect(service.getItem('bad')).toBeNull();
  });

  it('should remove an item', () => {
    service.setItem('key', 'value');
    service.removeItem('key');
    expect(service.getItem('key')).toBeNull();
  });

  it('should store arrays correctly', () => {
    service.setItem('arr', [1, 2, 3]);
    expect(service.getItem<number[]>('arr')).toEqual([1, 2, 3]);
  });
});
