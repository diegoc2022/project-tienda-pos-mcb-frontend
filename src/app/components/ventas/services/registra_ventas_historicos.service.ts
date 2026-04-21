import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import Environment from 'src/environments/environment.prod';

@Injectable()
export class RegistraVentasHistoricosService {
    private URL: string;
    private API: string;
    cantidad?: number;
    total?: number;

    constructor(private http: HttpClient) {
        this.URL = Environment.endpoint;
        this.API = 'ventas-historicos';
    }

    functRegistraVentasHistoricos(data: any[]): Observable<any[]> {
        return this.http.post<any[]>(`${this.URL}/${this.API}`, data);
    }

    funct_retorna_ventas_historicos_s(num_es: any, num_year: any) {
        return this.http.get(`${this.URL}/${this.API}/${num_es}/${num_year}`);
    }
}
