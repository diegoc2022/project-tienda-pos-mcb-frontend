import { Injectable, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import Environment from 'src/environments/environment.prod';

@Injectable({
    providedIn: 'root'
})
export class ProductosService implements OnInit {
    private URL?: string;
    private API?: string;
    private API2: string;
    private IP?: string;

    constructor(
        private http: HttpClient
    ) {
        this.URL = Environment.endpoint;
        this.API = 'venta-producto';
        this.API2 = 'productos';

    }

    ngOnInit(): void {

    }



    funct_crea_productos(products: any): Observable<any> {
        return this.http.post<any>(`${this.URL}/${this.API}`, {
            "codProd": products.codProd.toUpperCase(),
            "descripcion": products.nombre.toUpperCase(),
            "precio_compra": 0,
            "precio_venta": 0,
            "existencia": 0,
            "codigo_clasific": 0,
            "codigo_proveed": products.codProv,
            "iva": 0,
            "icui": 0,
            "utilidad": 0,
            "venta_por_und": false
        });
    }

    funct_elimina_productos_s(data: any): Observable<any> {
        return this.http.delete(`${this.URL}/${this.API}/${data}`)
    }

    funct_elimina_productos_masivos_s() {
        return this.http.delete(`${this.IP}/${this.API2}`)
    }

    funct_inserta_productos_masivo_s(data: any[]) {
        return this.http.post(`${this.IP}/${this.API2}`, data)
    }



}
