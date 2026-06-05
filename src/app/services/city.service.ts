import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { City } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CityService {
  private baseUrl = 'https://localhost:7005/api/City';

  constructor(private http: HttpClient) {}

  getAll(): Observable<City[]> {
    return this.http.get<City[]>(this.baseUrl);
  }

  getById(id: number): Observable<City> {
    return this.http.get<City>(`${this.baseUrl}/${id}`);
  }

  getByState(stateId: number): Observable<City[]> {
    return this.http.get<City[]>(`${this.baseUrl}/by-state/${stateId}`);
  }

  add(city: City): Observable<City> {
    return this.http.post<City>(this.baseUrl, city);
  }

  update(id: number, city: City): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, city);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
