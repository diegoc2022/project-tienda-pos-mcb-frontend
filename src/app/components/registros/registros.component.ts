import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ToastModule } from 'primeng/toast';
import { VinculosService } from '../vinculos/services/vinculos.service';
import { ProductosService } from '../productos/services/crea_productos.service';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
import * as Swal from 'sweetalert2';
import { formatearFecha } from '../formato-fecha/formato-fecha';

@Component({
  selector: 'app-registros',  
  templateUrl: './registros.component.html',
  styleUrl: './registros.component.scss',
  standalone: true,
  imports: [
    ToastModule,
    TableModule,
    CommonModule,
    ButtonModule,
    ProgressBarModule
    
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA] 
})
export class RegistrosComponent { 
  data:any[] = [];
  codigo_inicial:any;
  codigo_vinculo:any;
  habilitado:boolean = false;
  visible:boolean = false;
  constructor( 
      private productos:ProductosService,
      private vinculosservice: VinculosService,
      private messageService: MessageService, 
  ){}

  ngOnInit():void {
    this.visible = false;
  }

  funct_retorna_productos(){
    this.visible = true;
    this.vinculosservice.funct_retorna_todos_los_vinculos().subscribe({
      next:data=>{
        const objData = JSON.stringify(data);
        const obj = JSON.parse(objData);        
        this.data.length =0;
        for (let index = 0; index < obj.length; index++) {         
          this.data.push({
            codigoInicial:obj[index].codigoInicial,
            codigoVinculo:obj[index].codigoVinculo,
            descripcion:obj[index].producto.descripcion,
            createAt:formatearFecha(obj[index].producto.createAt),
            existencia:obj[index].producto.existencia,
            precio_venta:obj[index].producto.precio_venta
          })          
        }
        this.habilitado = true;
        this.visible = false;
      }
    })   
  }

  funct_elimina_productos(data:any){
   this.codigo_inicial = data.codigoInicial;
   this.codigo_vinculo = data.codigoVinculo;     
    Swal.default.fire({
      title: '¿Está seguro?',
      text: 'Que desea eliminar el producto con código: '+ data.codigoInicial +' de la base de datos',
      icon: 'warning',
      width: '330px',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.vinculosservice.funct_retorna_vinculos(this.codigo_vinculo).subscribe({
          next:data=>{
            const objData = JSON.stringify(data);
            const obj = JSON.parse(objData);                         
            if (obj.length > 0) {
              // Si hay vínculos, eliminarlos primero
              this.vinculosservice.functEliminaVinculosService(obj).subscribe({
                next:data=>{
                  // Después de eliminar vínculos, eliminar el producto
                  this.productos.funct_elimina_productos_s(this.codigo_inicial).subscribe({
                    next:data=>{
                      setTimeout(()=>{
                        this.data = this.data.filter(producto => producto.codigoInicial !== this.codigo_inicial);
                        //this.funct_retorna_productos();
                        this.messageService.add({severity:'warn', summary: 'Advertencia:', detail: 'Se ha eliminado un producto de la base de datos.', life: 3000});                
                      },1000)
                    }
                  })        
                }
              })       
            } else {
              // Si no hay vínculos, eliminar directamente el producto
              this.productos.funct_elimina_productos_s(this.codigo_inicial).subscribe({
                next:data=>{
                  setTimeout(()=>{
                    this.data = this.data.filter(producto => producto.codigoInicial !== this.codigo_inicial);
                    //this.funct_retorna_productos(); 
                    this.messageService.add({severity:'warn', summary: 'Advertencia:', detail: 'Se ha eliminado un producto de la base de datos.', life: 3000});          
                  },1000)
                }
              })       
            }               
          }
        })
      }
    });
  }
  
}
