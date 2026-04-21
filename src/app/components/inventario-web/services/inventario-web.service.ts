import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import Environment from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class InventarioWebService {

  private URL?: string;
  private API: string;

  constructor(private http: HttpClient) {
    this.URL = Environment.endpoint;
    this.API = 'movimientos';
  }

  funct_registra_movimientos_s(data: any): Observable<any> {
    return this.http.post<any>(`${this.URL}/${this.API}/stock`, data)
  }
}
