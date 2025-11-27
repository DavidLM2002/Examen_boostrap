import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Villanos, VillanoDetalle } from './model';

@Injectable({ providedIn: 'root' })
export class VillanosService {
  private baseUrl = 'https://mock.apidog.com/m1/1138567-1130812%20-default/supervillains-list';
  private baseUrl2 = 'https://mock.apidog.com/m1/1138567-1130812-default/villain';

  constructor(private http: HttpClient) { }

  getVillanos(): Observable<Villanos[]> {
    console.log(this.http.get<Villanos[]>(this.baseUrl));
    return this.http.get<Villanos[]>(this.baseUrl)
      .pipe(
        catchError(err => {
          console.error('[VillanosService] getVillanos error', err);
          throw err;
        })
      );
  }

  getVillano(): Observable<VillanoDetalle> {
    return this.http.get<VillanoDetalle>(this.baseUrl2)
      .pipe(
        catchError(err => {
          console.error('[VillanosService] getVillano error', err);
          throw err;
        })
      );
  }
}