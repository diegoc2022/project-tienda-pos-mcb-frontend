import { Component, ViewEncapsulation } from '@angular/core';
import { BehaviorSubjectService } from 'src/app/components/behaviorSubject/behaviorsubject.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { forkJoin, Subscription } from 'rxjs';
import { RetornaVentasService } from 'src/app/components/ventas/services/retorna_ventas.service';
import { MessageService } from 'primeng/api';
import { ImprimeFacturasService } from 'src/app/components/ventas-facturas/services/imprime-facturas.service';
import { CloseVentasService } from 'src/app/components/ventas/services/close-ventas.service';
import { FormVentas1Component } from '../../ventas/FormVentas1/formventas1.component';
import { IdSecuenciaService } from '../../secuencia/services/id_secuencia.service';
import { RegistraVentaProductosService } from '../../ventas/services/registra_ventas.service';
import { BdServiceService, Productos, Vinculos } from '../../dexie/bd.service';
import { RetornaProductoService } from '../../productos/services/retorna_productos.service';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-dialog-ventas-facturas1',
  templateUrl: './dialog-ventas-facturas1.component.html',
  styleUrls: ['./dialog-ventas-facturas1.component.scss']
})
export class DialogVentasFacturas1Component {
  visibleDialog: boolean = false;
  ventasProductos: any[] = [];
  venta_total: number = 0;
  total_efectivo: number = 0;
  total_cambio: number = 0;
  dataService$?: Subscription;
  form: FormGroup = new FormGroup({});
  dataObj?: any;
  idSecuencia: any[] = [];

  constructor(
    private behaviorSubject: BehaviorSubjectService,
    private retornaVentas: RetornaVentasService,
    private imprimeFacturaServices: ImprimeFacturasService,
    private closeVentas: CloseVentasService,
    private messageService: MessageService,
    private formVenta: FormVentas1Component,
    private secuencia: IdSecuenciaService,
    private registraVentas: RegistraVentaProductosService,
    private fb: FormBuilder,
    private db: BdServiceService,
    private products: RetornaProductoService
  ) {
    this.dataService$ = this.behaviorSubject.getData().subscribe({
      next: data => {
        if (data.origen == 'ventas') {
          this.visibleDialog = data.visible;
          this.total_cambio = 0;
          this.functRetornaVentas();
        }

      }, error: error => {
        console.log("ErrorBehavior: ", error);
      }
    });
  }

  ngOnInit() {
    this.form = this.fb.group({
      total_oper: [null, Validators.nullValidator],
      efectivo: [null, Validators.nullValidator],
      cambio: [null, Validators.nullValidator]
    });
    this.functRetornaVentas();
    this.funct_retorna_factura_c();
    this.formVenta.funct_retorna_factura_c();
    this.visibleDialog = false;
  }

  functRetornaVentas() {
    this.retornaVentas.functRetornaVentasService().subscribe(resp => {
      const objData = JSON.stringify(resp);
      const data = JSON.parse(objData);
      this.venta_total = 0;
      this.ventasProductos.length = 0;
      for (let index = 0; index < data.length; index++) {
        if (data[index].origen_venta == 'Ventas-1' && data[index].estado == 'abierto1') {
          this.ventasProductos.push(data[index]);
          this.venta_total = this.venta_total + data[index].subtotal;
        }
      }

    })

  }

  functCalculaEfectivo() {
    if (this.form.value.efectivo >= this.venta_total) {
      this.total_cambio = parseInt(this.form.value.efectivo) - this.venta_total;
      return;
    }
    this.total_cambio = 0;
    this.messageService.add({ severity: 'info', summary: 'Product Selected', detail: 'Debe ingresar un valor mayor o igual a total a pagar' });
  }

  functImprimeFacturas() {
    const numFactura = localStorage.getItem('factura')
    this.imprimeFacturaServices.funct_imprime_facturas(numFactura);
  }

  funct_retorna_factura_c() {
    const numFactura = Number(localStorage.getItem('factura'));
    this.idSecuencia.length = 0;
    this.idSecuencia.push({
      numero_factura: numFactura,
    })
  }

  functCloseVentas() {
    this.closeVentas.functCloseVentasService(this.ventasProductos).pipe(

      switchMap(() =>
        this.registraVentas.funct_registra_salidas_s(this.ventasProductos)
      ),

      switchMap(() =>
        this.secuencia.funct_genera_factura_s(this.idSecuencia)
      )

    ).subscribe({
      next: () => {
        // Actualizaciones locales
        this.funct_actualiza_data_indexieBD();
        this.formVenta.funct_retorna_factura_c();
        this.formVenta.functInpuFocus();
        setTimeout(() => {
          this.funct_retorna_factura_c();
          this.formVenta.functRetornaVentas();
        }, 1000)
        this.total_efectivo = 0;
        this.visibleDialog = false;
      },
      error: (error) => {
        console.error("Error:", error);
      }
    });
  }

  ngOnDestroy(): void {
    this.dataService$?.unsubscribe();
  }

  funct_actualiza_data_indexieBD() {
    // Cargamos los productos en la base de datos IndexedDB
    forkJoin({
      productos: this.products.funct_retorna_todos_los_productos(),
      vinculos: this.products.funct_retorna_full_vinculos()
    }).subscribe({
      next: async ({ productos, vinculos }) => {
        await this.db.productos.clear();
        await this.db.vinculos.clear();
        try {

          // 🔥 MAPEAR PRODUCTOS (solo lo que necesitas)
          const productosMap: Productos[] = productos.map((p: any) => ({
            codProd: p.codProd,
            descripcion: p.descripcion,
            precio_compra: p.precio_compra,
            precio_venta: p.precio_venta,
            existencia: p.existencia
          }));

          // 🔥 MAPEAR VINCULOS
          const vinculosMap: Vinculos[] = vinculos.map((v: any) => ({
            codigoInicial: v.codigoInicial,
            codigoVinculo: v.codigoVinculo
          }));

          // 🔒 GUARDAR EN TRANSACCIÓN
          await this.db.transaction('rw', this.db.productos, this.db.vinculos, async () => {

            await this.db.productos.bulkPut(productosMap);
            await this.db.vinculos.bulkPut(vinculosMap);

          });

          console.log('✔️ Datos sincronizados correctamente');

        } catch (error) {
          console.error('❌ Error guardando en Dexie', error);
        }

      },
      error: (err) => {
        console.error('❌ Error en API', err);
      }
    });

  }

}
