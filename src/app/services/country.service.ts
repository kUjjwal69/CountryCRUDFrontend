import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Country } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CountryService {
  private baseUrl = 'https://localhost:7005/api/Country';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Country[]> {
    return this.http.get<Country[]>(this.baseUrl);
  }

  getById(id: number): Observable<Country> {
    return this.http.get<Country>(`${this.baseUrl}/${id}`);
  }

  add(country: Country): Observable<Country> {
    return this.http.post<Country>(this.baseUrl, country);
  }

  update(id: number, country: Country): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, country);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
