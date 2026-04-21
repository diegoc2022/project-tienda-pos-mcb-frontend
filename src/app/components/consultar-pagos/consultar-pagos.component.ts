import { Component, ViewChild, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { FormsModule } from '@angular/forms';
import { ClientesService } from 'src/app/components/clientes/services/clientes.service';
import { DropdownModule } from 'primeng/dropdown';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { PagosService } from 'src/app/components/ventas-x-cobrar/services/pagos.service';
import { MessageService } from 'primeng/api';
import { formatearFecha } from '../formato-fecha/formato-fecha';
import { VentasXCobrarService } from 'src/app/components/ventas-x-cobrar/services/ventas-x-cobrar.service';


@Component({
  selector: 'app-consultar-pagos',  
  templateUrl: './consultar-pagos.component.html',
  styleUrl: './consultar-pagos.component.scss',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ToastModule,
    ButtonModule,    
    FormsModule,
    DropdownModule, 
    TableModule,
    CommonModule    
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]   
})
export class ConsultarPagosComponent {
  @ViewChild('codigo') inputNumberRef!: any;
  data:FormGroup = new FormGroup({});
  pagos_detalle:any[] =[];
  clientes:any[] =[];
  seleccionado:any = null;
  selectedProduct:any[] =[];
  nombre:string ='';
  codigo_venta:number =0;
  consumo_actual:number =0;
  saldo_restante:number =0;

  constructor(
    private fb: FormBuilder,
    private r_cliente:ClientesService,
    private pagos_s:PagosService,
    private message: MessageService,
    private ventas_x_c:VentasXCobrarService,     
  ){}
  
  ngOnInit() {
    this.data = this.fb.group({
      cliente: ['',Validators.required],
      codigo_venta:['',Validators.required]
    });

    this.funct_retorna_clientes_c();
  }

  funct_retorna_clientes_c(){
    this.r_cliente.funct_retorna_clientes_s().subscribe({
      next:data=>{
        const objData = JSON.stringify(data);
        const obj = JSON.parse(objData);        
        this.clientes =[];
        for (let index = 0; index < obj.length; index++) {          
          this.clientes.push({
            nombre:obj[index].codigo_venta +' - '+ obj[index].nombre,
            codigo_cliente: obj[index].codigo_cliente
          });          
        }
      }
    })
  }
  
  funct_retornar_pagos_detalles(){
    if (this.data.value.cliente != null && this.data.value.codigo_venta != "") { 
      this.ventas_x_c.funct_consulta_ventas_x_cliente(this.data.value).subscribe({
        next:data=>{
          const objData = JSON.stringify(data);
          const obj = JSON.parse(objData);           
          this.consumo_actual = 0;             
          for (let index = 0; index < obj.length; index++) {
            this.consumo_actual +=obj[index].subtotal                        
          }
          
          this.pagos_s.funct_retorna_pagos_s(this.data.value).subscribe({
            next:data=>{
              const objData = JSON.stringify(data);
              const obj = JSON.parse(objData);
              this.pagos_detalle.length = 0; 
              this.saldo_restante =0;               
              if (obj.length > 0) {
                for (let index = 0; index < obj.length; index++) { 
                  this.saldo_restante += obj[index].saldo_restante;         
                  this.pagos_detalle.push({
                    cedula:obj[index].cedula,
                    codigo_venta:obj[index].codigo_venta,
                    monto_total:obj[index].monto_total,
                    otros_pagos:obj[index].otros_pagos_realizados,
                    ultimo_pago:obj[index].ultimo_pago_realizado,
                    total_pagos:obj[index].total_pagos_realizados,
                    saldo_restante:this.consumo_actual - obj[index].total_pagos_realizados,
                    tipo_pago:obj[index].tipo_pago,
                    estado:obj[index].estado_id_venta,
                    fecha:formatearFecha(obj[index].fecha_registro)
                  });
                }
              } else {
                this.message.clear();
                this.message.add({severity:'warn', summary:'Informativo:', detail:'Este cliente no tiene pagos registrados con este id ventas: '+this.data.value.codigo_venta,life: 5000});
              }        
            }
          })                
        }
      })     

    } else {
      this.message.add({severity:'warn', summary:'Informativo:', detail:'El campo Cliente y Id ventas son obligarios para la consulta',life: 5000});
    }
  }

  funct_onchange(data:any){       
    if (data.value != null) {
      this.r_cliente.funct_retorna_one_cliente(data.value).subscribe({
        next:data=>{
          const objData = JSON.stringify(data);
          const obj = JSON.parse(objData);
          this.pagos_detalle =[];        
          for (let index = 0; index < obj.length; index++) {           
            this.nombre = obj[index].nombre; 
            this.codigo_venta = obj[index].codigo_venta;                      
          }
          this.data.get('codigo_venta')?.setValue(this.codigo_venta);
          const nextElement = (document.querySelector(`[formControlName="codigo_venta"]`) as HTMLElement);
          nextElement.focus();          
          
        }
      })
      
    }    
  }
}
