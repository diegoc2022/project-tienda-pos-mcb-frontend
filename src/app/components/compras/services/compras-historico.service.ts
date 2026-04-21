import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import Environment from 'src/environments/environment.prod';

@Injectable()
export class ComprasHistoricoService {
    private URL?: string;
    private API?: string;

    constructor(private http: HttpClient) {
        this.URL = Environment.endpoint;
        this.API = 'compras-historico';
    }

    funct_guarda_compras_historico(data: any[]): Observable<any> {
        return this.http.post<any[]>(`${this.URL}/${this.API}`, data)
    }

    funct_retorna_facturas_compras_s(data: any) {
        return this.http.get(`${this.URL}/${this.API}/${data}`);
    }

    funt_elimina_compras_factura_historico_s(data: any): Observable<any> {
        return this.http.delete<any>(`${this.URL}/${this.API}/${data}`);
    }

    funct_retorna_compras_historicos_s(fecha_inic: any, fecha_fin: any) {
        return this.http.get(`${this.URL}/${this.API}/result/${fecha_inic}/${fecha_fin}`);
    }
}
