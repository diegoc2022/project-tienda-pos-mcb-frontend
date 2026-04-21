import { Component, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RegistraVentaProductosService } from 'src/app/components/ventas/services/registra_ventas.service';
import { RetornaVentasService } from 'src/app/components/ventas/services/retorna_ventas.service';
import { UpdateVentasService } from 'src/app/components/ventas/services/edita_ventas.service';
import { EliminaVentasService } from 'src/app/components/ventas/services/elimina_ventas.service';
import { BehaviorSubjectService } from 'src/app/components/behaviorSubject/behaviorsubject.service';
import { forkJoin, Subscription, tap } from 'rxjs';
import { IdSecuenciaService } from '../../secuencia/services/id_secuencia.service';
import Swal, { SweetAlertOptions } from 'sweetalert2';
import { VinculosService } from 'src/app/components/vinculos/services/vinculos.service';
import { ImprimeFacturasService } from 'src/app/components/ventas-facturas/services/imprime-facturas.service';
import { ClientesService } from 'src/app/components/clientes/services/clientes.service';
import { VentasXCobrarService } from 'src/app/components/ventas-x-cobrar/services/ventas-x-cobrar.service';
import { AperturaCajaService } from '../../caja/apertura-caja/services/caja';
import { switchMap } from 'rxjs';
import { BdServiceService, Vinculos } from '../../dexie/bd.service';
import { Productos } from '../../dexie/bd.service';
import { EMPTY } from 'rxjs';
import { from } from 'rxjs';
import { RetornaProductoService } from '../../productos/services/retorna_productos.service';


@Component({
  selector: 'app-formventas1',
  templateUrl: './formventas1.component.html',
  styleUrls: ['./formventas1.component.scss'],
  providers: [MessageService]
})
export class FormVentas1Component implements OnInit {

  products: any[] = [];
  fecha_apertura: any = '';
  selectedProduct1?: any;
  selectedProduct2?: any[];
  data: FormGroup = new FormGroup({});
  data2: FormGroup = new FormGroup({});
  data3: FormGroup = new FormGroup({});
  formFactura: FormGroup = new FormGroup({});
  total_venta: number = 0;
  total_articulos: number = 1;
  origen_venta: string = 'Ventas-1';
  dataService$?: Subscription;
  openventas: string = 'abierto1';
  idApertCaja: any = 0;
  factura: any = 0;
  habilitado: boolean = false;
  visible: boolean = false;
  visible2: boolean = false;
  visible3: boolean = false;
  producto_unidad: any[] = [];
  elimina_paquete_producto: any[] = [];
  idSecuencia: any[] = [];
  clientes: any[] = [];
  isChecked: boolean = false;
  codigo_venta: number = 0;
  intervalo: any;
  cantidad: boolean = false;
  numTicket: any;
  user: any;
  id_caja: any;




  constructor(
    private registraVentas: RegistraVentaProductosService,
    private retornaVentas: RetornaVentasService,
    private editaVentas: UpdateVentasService,
    private eliminaVentas: EliminaVentasService,
    private messageService: MessageService,
    private behaviorSubject: BehaviorSubjectService,
    private retornaVinculos: VinculosService,
    private secuencia: IdSecuenciaService,
    private reimprime: ImprimeFacturasService,
    private fb: FormBuilder,
    private r_cliente: ClientesService,
    private ventas_xc: VentasXCobrarService,
    private apertura: AperturaCajaService,
    private db: BdServiceService,
    private productos: RetornaProductoService

  ) {

  }

  ngOnInit() {
    this.data = this.fb.group({
      codProducto: ['0']
    });

    this.data2 = this.fb.group({
      cantidad: [null, Validators.required]
    });

    this.data3 = this.fb.group({
      cliente: [null, Validators.required],
      codigo_venta: [null, Validators.required]
    });

    this.formFactura = this.fb.group({
      factura: [null, Validators.required]
    });
    this.user = localStorage.getItem('user');
    this.funct_actualiza_data_indexieBD();
    this.functRetornaVentas();
    this.funct_retorna_clientes_c();
    this.funct_retorna_factura_c();
    this.functInpuFocus();
    this.habilitado = false;
    this.visible2 = false;
    this.visible3 = false;
    this.fecha_apertura = localStorage.getItem('fecha_apertura');
    this.factura = localStorage.getItem('factura');
  }

  funct_genera_factura_c() {
    this.numTicket = Number(localStorage.getItem('factura'));
    this.idSecuencia.length = 0;
    this.idSecuencia.push({
      numero_factura: this.numTicket,
    })
  }

  functRetornaVentas() {
    this.retornaVentas.functRetornaVentasService().subscribe({
      next: resp => {
        const objData = JSON.stringify(resp);
        const data = JSON.parse(objData);
        this.total_articulos = 0;
        this.total_venta = 0;
        this.data.reset();
        this.products = [];
        for (let index = 0; index < data.length; index++) {
          if (data[index].estado == 'abierto1') {
            this.total_articulos++;
            this.products.push(data[index]);
            this.products.reverse();
            this.total_venta = this.total_venta + data[index].subtotal;

            if (data[index].existencia < 1) {
              this.habilitado = true;
              this.cantidad = true;
            }

            if (data[index].precio_compra > data[index].precio_venta) {
              this.habilitado = true;
              this.cantidad = true;
            }
          }
        }

      }
    })
  }


  funct_retorna_productos_indexieBD() {
    const codigo = this.data.value.codProducto;

    from(this.db.obtenerProductosDesdeScan(codigo)).pipe(
      switchMap(productos => {
        if (!productos?.length) {
          this.messageService.add({
            severity: 'error',
            summary: 'Error:',
            detail: 'El producto que intenta vender no existe o no se encuentra asociado',
            life: 5000
          });
          return EMPTY;
        }
        const id_caja = localStorage.getItem('id_caja');
        const productoData = productos[0];
        // Llamada directa a registrar venta
        return this.registraVentas.functRegistraVentasService(
          productoData,
          this.origen_venta,
          this.openventas,
          id_caja, // Asegúrate que esté disponible
          this.factura
        );
      }),
      switchMap(() => this.retornaVentas.functRetornaVentasService())
    ).subscribe({
      next: (carrito: any) => {
        if (!Array.isArray(carrito)) {
          console.error('La respuesta no es un array:', carrito);
          return;
        }

        // 🔹 Procesamiento en un solo bucle
        const abiertos: any[] = [];
        let total_venta = 0;
        let cantidadCero = false;
        let precioIncorrecto = false;

        for (const item of carrito) {
          if (item.estado === 'abierto1') {
            abiertos.push(item);
            total_venta += item.subtotal;
            if (item.cantidad <= 0) cantidadCero = true;
            if (item.precio_compra > item.precio_venta) precioIncorrecto = true;
          }
        }

        // Ordenar solo al final
        this.products = abiertos.sort((a, b) => b.id - a.id);
        this.total_articulos = abiertos.length;
        this.total_venta = total_venta;

        // Activar flags si hay errores
        if (cantidadCero || precioIncorrecto) {
          this.habilitado = true;
          this.cantidad = true;
        }

        this.data.reset();
        this.functInpuFocus();
      },
      error: (err) => {
        console.error('💥 Error en flujo', err);
      }
    });
  }


  funct_retorna_factura_c() {
    this.secuencia.funct_retorna_factura_s().subscribe({
      next: id => {
        const obj = JSON.parse(JSON.stringify(id));
        this.factura = obj.num_secuencia + 1;
        localStorage.setItem('factura', this.factura);
      }
    })
    if (this.total_articulos == 0) {
      this.habilitado = false;
    }
  }

  functEditaVentas(product: any) {
    this.editaVentas.functEditaCantidadService(product).subscribe({
      next: data => {
        this.functRetornaVentas();
        this.functInpuFocus();
      }
    })
  }



  functEliminaItemVentas(product: any) {
    this.eliminaVentas.functEliminaVentasService(product).pipe(
      switchMap(() =>
        this.retornaVentas.functRetornaVentasService()
      ), tap((carrito: any) => {

        const abiertos = carrito.filter((item: any) => item.estado === 'abierto1');
        this.products = abiertos.sort((a: any, b: any) => b.id - a.id);

        this.total_articulos = abiertos.length;

        this.total_venta = abiertos.reduce(
          (acc: any, item: any) => acc + item.subtotal,
          0
        );

        this.habilitado = false;
        this.cantidad = false;
        this.producto_unidad = [];

        this.functInpuFocus();

        this.messageService.clear();
        this.messageService.add({
          severity: 'warn',
          summary: 'Advertencia:',
          detail: 'Se ha eliminado un producto del carrito de compras.',
          life: 3000
        });

      })

    ).subscribe({

      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: err.message || 'No se pudo eliminar el producto',
          life: 3000
        });
      }

    });

  }


  functVisibleDialogVentasFacturas1() {
    if (this.habilitado == false) {
      this.behaviorSubject.setData({ origen: 'ventas', visible: true });
    } else {
      this.messageService.clear();
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia:',
        detail: 'Error al guardar: Hay productos en pantalla con existencia en Cero o valores incorrectos',
        life: 5000
      });
    }

  }

  functVisibleDialogEncabezado() {
    this.behaviorSubject.setData({ origen: 'encabezado', visible: true });
  }

  functOrigengBuscaProductos() {
    this.behaviorSubject.setData({ origen: 'buscap', visible: true });
  }

  functVisibleDialogOtrasVentas() {
    this.behaviorSubject.setData({ origen: 'otrasv', visible: true });
  }

  funct_mostrar_dialog_reimprimir_factura() {
    this.visible2 = true
  }

  functInpuFocus() {
    const nextElement = (document.querySelector(`[formControlName="codProducto"]`) as HTMLElement);
    nextElement.focus();
  }

  funct_reimprime_facturas() {
    this.idSecuencia.length = 0;
    this.idSecuencia.push({
      numero_factura: this.formFactura.value.factura
    })

    if (this.idSecuencia[0].numero_factura != '' || this.idSecuencia[0].numero_factura != 0) {
      this.reimprime.funct_imprime_facturas(this.idSecuencia[0].numero_factura);
      this.visible2 = false;
      this.functInpuFocus();
    } else {
      this.messageService.add({ severity: 'error', summary: 'Error:', detail: 'Para reimprimir debe ingresar un número de ticket', life: 3000 });
    }

  }

  ngOnDestroy() {
    this.dataService$?.unsubscribe();
  }

  funct_elimina_id_ventas() {
    Swal.fire({
      title: '¡Avertencia!',
      text: '¿Desea eliminar todos los productos del carrito de compras?',
      icon: 'warning',
      width: '400px',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Si deseo eliminarlos',
      cancelButtonText: 'No eliminar',
    } as SweetAlertOptions).then((result) => {
      if (result.value) {
        this.eliminaVentas.funct_elimina_id_ventas(this.products).subscribe({
          next: () => {
            // 🔥 Limpiar frontend directamente
            this.products = [];
            this.total_articulos = 0;
            this.total_venta = 0;

            this.functInpuFocus();

            this.messageService.add({
              severity: 'warn',
              summary: 'Advertencia:',
              detail: 'Se han eliminado todos los productos del carrito de compras.',
              life: 3000
            });

          },
          error: (err) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: err.message || 'No se pudo eliminar',
              life: 3000
            });
          }

        });

      }
    });
  }

  onRowSelect(event: any) {
    this.retornaVinculos.funct_retorna_vinculos(event.data.codProd).subscribe({
      next: data => {
        const objData = JSON.stringify(data);
        const obj = JSON.parse(objData);
        if (obj != null) {
          this.eliminaVentas.functEliminaVentasService(this.elimina_paquete_producto[0]).subscribe({
            next: data => {
              this.registraVentas.functRegistraVentasService(obj[0].producto, this.origen_venta, this.openventas, this.idApertCaja, this.factura).subscribe({
                next: data => {
                  this.functRetornaVentas();
                  this.functInpuFocus();
                  this.visible = false;
                }
              });
            }
          })
        }
      }
    })
  }

  funct_show_dualog(product: any) {
    this.elimina_paquete_producto.length = 0;
    this.retornaVinculos.funct_retorna_vinculos(product.codProd).subscribe({
      next: data => {
        const objData = JSON.stringify(data);
        const obj = JSON.parse(objData);
        this.producto_unidad.length = 0;
        this.producto_unidad.push(obj[1].producto);
        this.visible = true;
        this.elimina_paquete_producto.push({
          id: product.id,
          codProd: product.codProd
        });

      }

    })

  }

  on_checkbox_change(event: any) {
    if (event.checked == true) {
      this.isChecked = true;
      this.visible3 = true;
      if (this.cantidad == true) {
        this.habilitado = true;
      } else {
        this.habilitado = false;
      }
    }
  }

  funct_retorna_clientes_c() {
    this.r_cliente.funct_retorna_clientes_s().subscribe({
      next: data => {
        const objData = JSON.stringify(data);
        const obj = JSON.parse(objData);
        this.clientes = [];
        for (let index = 0; index < obj.length; index++) {
          this.clientes.push(obj[index]);
        }
      }
    })
  }

  on_gialog_hide() {
    this.isChecked = false;
    this.functInpuFocus();
    if (this.cantidad == true) {
      this.habilitado = true;
    } else {
      this.habilitado = false;
    }
  }

  funct_registra_ventas_x_cobrar_c() {
    if (this.data3.invalid) {
      this.data3.markAllAsTouched();
      Object.values(this.data3.controls).forEach(control => control.markAsDirty());

      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia:',
        detail: 'Para guardar ventas por cobrar, primero debe elegir un cliente',
        life: 5000
      });
      return;
    }

    if (this.products.length === 0) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia:',
        detail: 'No hay productos para asociar a este cliente.',
        life: 3000
      });
      return;
    }

    this.funct_genera_factura_c();

    this.ventas_xc.funct_registra_ventas_x_cobrar_s(this.products, this.data3.value).pipe(

      switchMap(() => this.registraVentas.funct_registra_salidas_s(this.products)),

      switchMap(() => this.secuencia.funct_genera_factura_s(this.idSecuencia)),

      switchMap(() => this.eliminaVentas.funct_elimina_id_ventas(this.products))

    ).subscribe({
      next: () => {

        this.funct_actualiza_data_indexieBD();
        this.funct_retorna_factura_c();
        this.visible3 = false;
        this.functInpuFocus();

        setTimeout(() => {
          this.functRetornaVentas();
        }, 1000)

        this.messageService.add({
          severity: 'success',
          summary: 'Informativo:',
          detail: 'Ventas por cobrar guardadas exitosamente.',
          life: 3000
        });
      },
      error: (err) => {
        console.error(err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Ocurrió un problema al guardar la venta.',
          life: 4000
        });
      }
    });
  }


  funct_actualiza_data_indexieBD() {
    // Cargamos los productos en la base de datos IndexedDB
    forkJoin({
      productos: this.productos.funct_retorna_todos_los_productos(),
      vinculos: this.productos.funct_retorna_full_vinculos()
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



  funct_retorna_one_cliente_c(data: any) {
    this.codigo_venta = 0;
    this.r_cliente.funct_retorna_one_cliente(data.value).subscribe({
      next: data => {
        const objData = JSON.stringify(data);
        const obj = JSON.parse(objData);
        for (let index = 0; index < obj.length; index++) {
          this.data3.get('codigo_venta')?.setValue(parseInt(obj[index].codigo_venta));
        }
      }
    })
  }
}









