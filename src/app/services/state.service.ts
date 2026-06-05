import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { State } from '../models/models';

@Injectable({ providedIn: 'root' })
export class StateService {
  private baseUrl = 'https://localhost:7005/api/State'; 

  constructor(private http: HttpClient) {}

  getAll(): Observable<State[]> {
    return this.http.get<State[]>(this.baseUrl);
  }

  getByCountry(countryId: number): Observable<State[]> {
    return this.http.get<State[]>(`${this.baseUrl}/by-country/${countryId}`);
  }

  add(state: State): Observable<State> {
    return this.http.post<State>(this.baseUrl, state);
  }

  update(id: number, state: State): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, state);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
