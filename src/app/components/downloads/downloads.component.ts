import { Component, ElementRef, ViewChild } from '@angular/core';
import * as Swal from 'sweetalert2';
import { DownloadsService } from './services/downloads.service';
import { ProductosService } from 'src/app/components/productos/services/crea_productos.service';
import { VinculosService } from 'src/app/components/vinculos/services/vinculos.service';

@Component({
  selector: 'app-downloads',
  standalone: true,
  imports: [],
  templateUrl: './downloads.component.html',
  styleUrl: './downloads.component.scss'
})
export class DownloadsComponent {

@ViewChild('progressBar') progressBar?: ElementRef;
data_productos:any[] = [];
data_vinculos:any[] = [];
porcentaje:number = 0 ;
total_productos_descargados:number = 0;
total_vinculos_descargados:number =0;
total_productos_actualizados:number =0;
total_vinculos_actualizados:number =0;

 constructor(
  private services:DownloadsService, 
  private productos:ProductosService,
  private vinculos:VinculosService,  
){}

  funct_descarga_productos_c(){ 
    this.total_productos_descargados =0;
    this.total_vinculos_descargados = 0;  
    this.data_productos = [];
    this.data_vinculos = [];
    this.services.funct_retona_productos_prod_s().subscribe({
      next:data=>{
        const objData = JSON.stringify(data);
        const obj = JSON.parse(objData);            
        for (let index = 0; index < obj.length; index++) {      
          this.total_productos_descargados++
          this.porcentaje = Math.floor((this.total_productos_descargados / obj.length) * 100);          
          this.data_productos.push(obj[index]);          
          if (this.progressBar) {
            this.progressBar.nativeElement.style.width = `${this.porcentaje}%`;
            this.progressBar.nativeElement.setAttribute('aria-valuenow', this.porcentaje);
            this.progressBar.nativeElement.textContent = `${this.porcentaje}%`;
          }                       
        }
        
        this.services.funct_retorna_vinculos_prod_s().subscribe({
          next:data=>{
            const objData = JSON.stringify(data);
            const obj = JSON.parse(objData);  
            for (let index = 0; index < obj.length; index++) {
              this.data_vinculos.push(obj[index]);
              this.total_vinculos_descargados++
            }               
          }
          
        })
        
      }
    })
  }

  funct_actualiza_data_c(){
      Swal.default.fire({
        title: '¿Está seguro?',
        text: 'Que desea continuar con la actualización de los datos en BD Local',
        icon: 'warning',
        width: '330px',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Aceptar',
        cancelButtonText: 'Cancelar'
      }).then((result) => {
        if (result.isConfirmed) {
          this.vinculos.funct_elimina_vinculos_masivos_s().subscribe({
            next:data=>{                                        
                this.productos.funct_elimina_productos_masivos_s().subscribe({
                  next:data=>{                                                                                               
                      this.productos.funct_inserta_productos_masivo_s(this.data_productos).subscribe({
                        next:data =>{
                          const objData = JSON.stringify(data);
                          const obj = JSON.parse(objData);                                                                                   
                          if (obj > 0) {
                            this.total_productos_actualizados = 0;                           
                            this.total_productos_actualizados = obj;                                                         
                            this.vinculos.funct_inserta_vinculos_masivos_s(this.data_vinculos).subscribe({
                              next:data=>{
                                const objData = JSON.stringify(data);
                                const obj = JSON.parse(objData);                                                            
                                if (obj > 0) {
                                  this.total_vinculos_actualizados = 0;
                                  this.total_vinculos_actualizados = obj;                                        
                                  this.data_productos =[];
                                  this.data_vinculos = [];                                  
                                  this.funct_ejecuta_dialog();
                                }  
                              }
                            })
                          }                          
                        }
                      })                                       
                    }
                 })                                        
              },error: (err) =>{
                Swal.default.fire({
                  title: 'Error de conexión',
                  width: '300px',        
                  text: 'Inserción de datos fallido, no se pudo conectar al servidor.',
                  icon: 'error',
                  confirmButtonText: 'Aceptar',
                  background: '#cb4335',
                  color: '#FFF',
                });
              }
          })            
        }
      });      
  }

  funct_ejecuta_dialog(){
    Swal.default.fire({
      title: '¡Éxito!',
      text: 'Operación completada con éxito',
      icon: 'success',
      width:'300px',
      confirmButtonText: 'Aceptar',
      background: '#0d6efd',
      color:'#FFF',
    });
  }

}
