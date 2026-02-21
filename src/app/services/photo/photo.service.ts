import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, delay, Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import type { Photo, PhotoDto } from '../../models/photo.model';

@Injectable({ providedIn: 'root' })
export class PhotoService {
  private http = inject(HttpClient);

  private readonly baseUrl = 'https://picsum.photos';
  private readonly limit = 24;
  private readonly minDelay = 200;
  private readonly maxDelay = 300;
  private readonly thumbnailWidth = 200;
  private readonly thumbnailHeight = 300;

  private get randomDelay() {
    return this.minDelay + Math.random() * (this.maxDelay - this.minDelay);
  }

  getPhotos(page: number, limit = this.limit): Observable<Photo[]> {
    return this.http
      .get<PhotoDto[]>(`${this.baseUrl}/v2/list`, {
        params: {
          page,
          limit,
        },
      })
      .pipe(
        delay(this.randomDelay),
        map((photoDtoList) =>
          photoDtoList.map((photoDto) => ({
            id: photoDto.id,
            url: photoDto.download_url,
            thumbnailUrl: `${this.baseUrl}/id/${photoDto.id}/${this.thumbnailWidth}/${this.thumbnailHeight}`,
            width: photoDto.width,
            height: photoDto.height,
          })),
        ),
        catchError((error) => {
          console.error('Failed to get photos:', error);
          return of([]);
        }),
      );
  }
}
