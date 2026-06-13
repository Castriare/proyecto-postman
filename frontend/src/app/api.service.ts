import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  // ✅ Backend real para auth
  private backendUrl = 'http://localhost:3000/api';

  // ✅ Postman Mock para vuelos
  private mockUrl = 'https://d345ddea-96b1-4d33-a757-51ca0cbf775c.mock.pstmn.io';

  constructor(private http: HttpClient) { }

  // — AUTH va al backend real —
  register(data: any): Observable<any> {
    return this.http.post(`${this.backendUrl}/auth/register`, data);
  }

  login(data: any): Observable<any> {
    return this.http.post(`${this.backendUrl}/auth/login`, data);
  }

  verify2fa(data: any): Observable<any> {
    return this.http.post(`${this.backendUrl}/auth/verify-2fa`, data);
  }

  // — VUELOS va al Mock de Postman —
  saveFlight(data: any, token: string): Observable<any> {
    const headers = { 'Authorization': `Bearer ${token}` };
    return this.http.post(`${this.mockUrl}/Agencia/Vuelos`, data, { headers });
  }

  getFlights(token: string): Observable<any> {
    const headers = { 
    'Authorization': `Bearer ${token}`,
    'Cache-Control': 'no-cache'
  };
    return this.http.get(`${this.mockUrl}/Agencia/Vuelos`, { headers });
  }
}