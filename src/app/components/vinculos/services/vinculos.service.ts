
import { HttpClient } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import Environment from 'src/environments/environment.prod';

@Injectable()
export class VinculosService implements OnInit {
    private URL: string;
    private API: string;

    constructor(private http: HttpClient) {
        this.URL = Environment.endpoint;
        this.API = 'vinculos';
    }

    ngOnInit(): void {

    }

    functRegistraVinculosService(data: any): Observable<any> {
        return this.http.post<any>(`${this.URL}/${this.API}`, {
            "codigoInicial": data.codigoInic.toUpperCase(),
            "codigoVinculo": data.codigoVinc.toUpperCase()
        })
    }

    funct_retorna_todos_los_vinculos() {
        return this.http.get(`${this.URL}/${this.API}`);
    }

    funct_retorna_vinculos(id: any) {
        return this.http.get(`${this.URL}/${this.API}/${id}`);
    }

    functEliminaVinculosService(data: any): Observable<any> {
        return this.http.delete(`${this.URL}/${this.API}/${data[0].codigoInicial}/${data[0].codigoVinculo}`);
    }

    funct_elimina_vinculos_masivos_s() {
        return this.http.delete(`${this.URL}/${this.API}`)
    }

    funct_inserta_vinculos_masivos_s(data: any[]): Observable<any[]> {
        return this.http.post<any[]>(`${this.URL}/${this.API}`, data);
    }

}
