import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EntityRecord } from './api.models';

@Injectable({
  providedIn: 'root'
})
export class EntityApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8081/api';

  list(endpoint: string): Observable<EntityRecord[]> {
    return this.http.get<EntityRecord[]>(`${this.baseUrl}/${endpoint}`);
  }

  create(endpoint: string, payload: EntityRecord): Observable<EntityRecord> {
    return this.http.post<EntityRecord>(`${this.baseUrl}/${endpoint}`, payload);
  }

  update(endpoint: string, id: number, payload: EntityRecord): Observable<EntityRecord> {
    return this.http.put<EntityRecord>(`${this.baseUrl}/${endpoint}/${id}`, payload);
  }

  delete(endpoint: string, id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${endpoint}/${id}`);
  }
}
