import { Component } from '@angular/core';
import { MessageService } from 'primeng/api';
import * as Swal from 'sweetalert2';
import { EliminaDataTemporalService } from 'src/app/components/ventas/services/elimina-data-temporal.service';
import { RegistraVentasHistoricosService } from 'src/app/components/ventas/services/registra_ventas_historicos.service';
import { RetornaVentasService } from 'src/app/components/ventas/services/retorna_ventas.service';
import { AperturaCajaService } from 'src/app/components/caja/apertura-caja/services/caja';
import { ReactiveFormsModule } from '@angular/forms';
import { ToastModule } from 'primeng/toast';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-migrar-ventas',
  templateUrl: './migrar-ventas.component.html',
  styleUrl: './migrar-ventas.component.scss',
  standalone: true,
  imports: [ReactiveFormsModule, ToastModule, TableModule],
})
export class MigrarVentasComponent {
  selectedProduct1?: any[];
  products: any[] = [];
  idCaja: number = 0;
  base_caja: number = 0;
  fecha_actual?: string;
  user: any;

  constructor(
    private ventas: RetornaVentasService,
    private eliminaDataTemporal: EliminaDataTemporalService,
    private messageService: MessageService,
    private registraVentasHistorico: RegistraVentasHistoricosService,
    private apertura: AperturaCajaService,
  ) { }

  ngOnInit() {
    this.user = localStorage.getItem('user');
    this.funct_retorna_ventas_c();
    this.funct_retorna_apertura_caja();
  }

  funct_retorna_apertura_caja() {
    this.apertura.funct_retorna_apertura_caja(this.user).subscribe({
      next: data => {
        const objData = JSON.stringify(data);
        const obj = JSON.parse(objData);
        this.idCaja = 0;
        this.fecha_actual = '';
        this.base_caja = 0;
        this.idCaja = obj.id_caja;
        this.fecha_actual = obj.fecha_registro.substring(0, 10)
        this.base_caja = obj.total_base;
      }
    })
  }

  funct_retorna_ventas_c() {
    this.ventas.functRetornaVentasService().subscribe({
      next: data => {
        const objData = JSON.stringify(data);
        const obj = JSON.parse(objData);
        this.products.length = 0;
        for (let index = 0; index < obj.length; index++) {
          if (obj[index].estado == 'cerrado1') {
            this.products.push(obj[index]);
          }
        }
      }
    })
  }

  funct_migrar_ventas_del_dia_c() {
    Swal.default.fire({
      title: '¿Está seguro?',
      text: 'Que desea migrar las ventas del dia a la tabla de histórico',
      icon: 'warning',
      width: '330px',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si, voy a migrar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        if (this.products.length > 0) {
          this.registraVentasHistorico.functRegistraVentasHistoricos(this.products).subscribe({
            next: data => {
              this.eliminaDataTemporal.funct_elimina_ventas_temporal().subscribe({
                next: data => {
                  const objData = JSON.stringify(data);
                  const result = JSON.parse(objData);
                  localStorage.removeItem('estado_apertura');
                  localStorage.setItem('base_caja', '0');
                  this.products.length = 0;
                  this.messageService.add({ severity: 'success', summary: 'Información', detail: 'Migración registrada exitosamente', life: 3000 });
                }
              })
            }
          })

        } else {
          this.messageService.add({ severity: 'warn', summary: 'Advertencia:', detail: 'No hay data para migrar' });
        }
      }
    });

  }

}
