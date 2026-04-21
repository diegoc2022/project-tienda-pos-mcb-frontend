import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import Environment from 'src/environments/environment.prod';
import { Observable } from 'rxjs';

@Injectable()
export class EditaCodigoService {
    private URL?: string;
    private API?: string;

    constructor(private http: HttpClient) {
        this.URL = Environment.endpoint;
        this.API = 'editar';
    }

    funct_edita_codigo_producto_s(data: any) {
        return this.http.patch(`${this.URL}/${this.API}/codigo/${data.codInicial}`, {
            "codProd": data.codNuevo.toUpperCase()
        });
    }

    funct_edita_precio_ventas_s(cod: any, data: any) {
        return this.http.patch(`${this.URL}/${this.API}/precioVentas/${cod}`, {
            "precio_venta": data
        });
    }

    funct_edita_precio_compras_s(cod: any, data: any) {
        return this.http.patch(`${this.URL}/${this.API}/precioCompras/${cod}`, {
            "precio_compra": data
        });
    }

    funct_edita_existencia_s(cod: any, data: any) {
        let cant = parseInt(data);
        return this.http.patch(`${this.URL}/${this.API}/cantidad/${cod}`, {
            "existencia": cant
        });
    }

    func_activa_asociacion_unidad_s(cod: any, estado: boolean): Observable<any> {
        return this.http.patch(`${this.URL}/${this.API}/activar/${cod}`, {
            "venta_por_und": estado
        });
    }

    funct_edita_nombre_producto_s(data: any) {
        return this.http.patch(`${this.URL}/${this.API}/producto/${data.codInicial}`, {
            "descripcion": data.codNuevo.toUpperCase()
        });
    }

}
