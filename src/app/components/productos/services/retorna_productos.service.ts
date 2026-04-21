import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import Environment from 'src/environments/environment.prod';

@Injectable({
    providedIn: 'root'
})
export class RetornaProductoService {
    private URL?: string;
    private API?: string
    private API2?: string

    constructor(private http: HttpClient) {
        this.URL = Environment.endpoint;
        this.API = 'vinculos';
        this.API2 = 'venta-producto';
    }

    funct_retorna_todos_los_productos(): Observable<any> {
        return this.http.get(`${this.URL}/${this.API2}`)
    }

    funct_retorna_vinculo_productos(codProducto: any): Observable<any> {
        return this.http.get(`${this.URL}/${this.API}/${codProducto}`);
    }

    funct_retorna_full_vinculos(): Observable<any> {
        return this.http.get(`${this.URL}/${this.API}`);
    }

}