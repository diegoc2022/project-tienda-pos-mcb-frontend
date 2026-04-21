import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import Environment from 'src/environments/environment.prod';

@Injectable()
export class PagosService {
    private URL: string;
    private API: string;
    constructor(private http: HttpClient) {
        this.URL = Environment.endpoint
        this.API = 'pagos';
    }

    funct_registra_pagos_s(data: any) {
        return this.http.post<any>(`${this.URL}/${this.API}`, data);
    }

    funct_retorna_pagos_s(data: any) {
        return this.http.get(`${this.URL}/${this.API}/${data.cliente}/${data.codigo_venta}`)
    }
}
