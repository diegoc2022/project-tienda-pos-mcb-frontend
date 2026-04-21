import { HttpClient } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { format } from 'date-fns';
import { Observable } from 'rxjs';
import Environment from 'src/environments/environment.prod';

@Injectable()
export class ComprasService {
    private URL?: string;
    private API?: string;
    fecha_actual: any;
    hora_actual: any;
    mes: any;
    year: any;
    date: Date = new Date();

    constructor(private http: HttpClient) {
        this.URL = Environment.endpoint;
        this.API = 'compras';
    }

    functCreateCompras(data: any, data2: any) {
        this.fecha_actual = format(this.date, 'yyyy-MM-dd');
        this.mes = format(this.date, 'M');
        this.year = format(this.date, 'yyyy');
        this.hora_actual = format(new Date(), 'HH:mm');
        return this.http.post(`${this.URL}/${this.API}`, {
            "cod_producto": data2.codProd.toUpperCase(),
            "descripcion": data2.descrip.toUpperCase(),
            "num_factura": data.factura.toUpperCase(),
            "tipo_compra": data.varios,
            "precio_unitario": data2.precio_und,
            "cantidad": data2.cantidad,
            "subtotal": data2.costo_sin_iva,
            "descuento": data2.desc,
            "total_descuento": data2.total_desc,
            "iva": data2.iva,
            "total_iva": data2.totaliva,
            "icui": data2.icui,
            "total_icui": data2.totalicui,
            "total_compras": data2.total_costo,
            "costo_unidad": data2.costo_und,
            "utilidad": data2.utilidad,
            "precio_venta": data2.precioVenta,
            "num_mes": this.mes,
            "num_year": this.year,
            "fecha_registro": this.fecha_actual,
            "hora_registro": this.hora_actual
        })
    }

    functRetornaCompras() {
        return this.http.get(`${this.URL}/${this.API}`);
    }

    functEliminaItemCompras(data: any) {
        return this.http.delete(`${this.URL}/${this.API}/item/${data}`);
    }

    funct_elimina_factura_compras_temp_s() {
        return this.http.delete(`${this.URL}/${this.API}`);
    }

    funct_edita_producto_compras(data: any[]): Observable<any[]> {
        return this.http.post<any[]>(`${this.URL}/${this.API}`, data);
    }

}
