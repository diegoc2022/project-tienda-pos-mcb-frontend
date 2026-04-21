import { Component, OnDestroy, ViewChild } from '@angular/core';
import { MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';
import { BehaviorSubjectService } from 'src/app/components/behaviorSubject/behaviorsubject.service';
import { RetornaComprasService } from 'src/app/components/compras/services/retorna-compras.service';
import { RegistraVentaProductosService } from 'src/app/components/ventas/services/registra_ventas.service';
import { FormVentas1Component } from '../../ventas/FormVentas1/formventas1.component';
import { Table } from 'primeng/table';
import { RetornaProductoService } from '../../productos/services/retorna_productos.service';
import { AperturaCajaService } from '../../caja/apertura-caja/services/caja';

@Component({
  selector: 'app-busca-productos',
  templateUrl: './busca-productos.component.html',
  styleUrls: ['./busca-productos.component.scss']
})
export class BuscaProductosComponent implements OnDestroy {
  @ViewChild('dt2') dt2?: Table;
  visible: boolean = false;
  dataBuscaProductos: any[] = [];
  selectedProduct1?: any[];
  dataService$?: Subscription;
  loading: boolean = false;
  origen_ventas: string = 'Ventas-1';
  openventas: string = 'abierto1';
  closeventas: string = 'cerrado1';
  idApertCaja?: number;
  idVentas: number = 0;
  prefijo_rem: string = '';
  codigo: string = '';
  user: any;


  constructor(
    private behaviorSubject: BehaviorSubjectService,
    private retornaCompras: RetornaComprasService,
    private messageService: MessageService,
    private retornaProductos: RetornaProductoService,
    private registraVentas: RegistraVentaProductosService,
    private formVenta: FormVentas1Component,
    private apertura: AperturaCajaService,
  ) {
    this.dataService$ = this.behaviorSubject.getData().subscribe({
      next: data => {
        if (data.origen == 'buscap') {
          this.visible = data.visible;
        }
      }, error: error => {
        console.log("ErrorBehavior: ", error);
      }
    });
  }

  ngOnInit() {
    this.visible = false;
    this.user = localStorage.getItem('user');
    this.functRetornaProductos();
  }

  functRetornaProductos() {
    this.retornaCompras.functRetornaComprasService().subscribe({
      next: data => {
        const objData = JSON.stringify(data);
        const obj = JSON.parse(objData);
        this.dataBuscaProductos = []
        for (let index = 0; index < obj.length; index++) {
          this.dataBuscaProductos.push(obj[index]);
        }
      }
    })
  }

  onRowSelect(event: any) {
    this.retornaProductos.funct_retorna_vinculo_productos(event.data.codProd).subscribe({
      next: (data: any) => {
        const data2 = JSON.parse(JSON.stringify(data));
        if (data2[0].producto != null) {
          let factura = localStorage.getItem('factura');
          this.apertura.funct_retorna_apertura_caja(this.user).subscribe({
            next: data => {
              const obj = JSON.parse(JSON.stringify(data));
              this.registraVentas.functRegistraVentasService(data2[0].producto, this.origen_ventas, this.openventas, obj.id_caja, factura).subscribe({
                next: resp => {
                  this.formVenta.functRetornaVentas();
                  this.formVenta.functInpuFocus();
                  this.visible = false;
                  this.messageService.add({ severity: 'info', summary: 'Product Selected', detail: 'Acaba de agregar un producto mas en la lista de compras', life: 3000 });
                }, error: any => {
                  console.log("Error: error");
                }
              });
            }
          })

        } else {
          this.messageService.add({ severity: 'error', summary: 'Product Selected', detail: 'El producto que intenta vender no existe en base de datos', life: 3000 });
        }
      }

    });
  }

  clear(table: Table) {
    table.clear();
  }

  ngOnDestroy(): void {
    this.dataService$?.unsubscribe();
  }

}
