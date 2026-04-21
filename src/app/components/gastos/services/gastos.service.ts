import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import Environment from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class GastosServices {
  private URL: string;
  private API: string;
  constructor(private http: HttpClient) {
    this.URL = Environment.endpoint
    this.API = 'gastos';
  }

  funct_registra_gastos_operativos_s(data: any) {
    return this.http.post(`${this.URL}/${this.API}`, data);
  }

  funt_retorna_gastos_operativos_s(num_mes: any, num_year: any) {
    return this.http.get(`${this.URL}/${this.API}/${num_mes}/${num_year}`);
  }

}

