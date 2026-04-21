
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import Environment from 'src/environments/environment.prod';

@Injectable()
export class ComprasFacturasService {
    private URL?: string;
    private API?: string;
    constructor(private http: HttpClient) {
        this.URL = Environment.endpoint
        this.API = 'compras-facturas';
    }

    functGetComprasFacturasService(factura: any) {
        return this.http.get(`${this.URL}/${this.API}/${factura}`);
    }

    functCreateComprasFacturas(num: any) {
        return this.http.post(`${this.URL}/${this.API}`, {
            "factura": num[0].num_factura.toUpperCase()
        })
    }

    funct_elimina_compras_facturas_s(data: any) {
        return this.http.delete<any>(`${this.URL}/${this.API}/${data}`);
    }
}
