import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { format } from 'date-fns';
import { MessageService } from 'primeng/api';
import { EditaCodigoService } from 'src/app/components/ventas/services/edita-codigo.service';
import { VinculosService } from 'src/app/components/vinculos/services/vinculos.service';
import { BdServiceService, Productos, Vinculos } from '../dexie/bd.service';
import { RetornaProductoService } from '../productos/services/retorna_productos.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-vinculos',
  templateUrl: './vinculos.component.html',
  styleUrls: ['./vinculos.component.scss']
})
export class VinculosComponent {
  @ViewChild('siguienteInput') siguienteInput?: ElementRef;
  @ViewChild('siguienteInput2') siguienteInput2?: ElementRef;
  fecha_actual?: string;
  date: Date = new Date();
  data: FormGroup = new FormGroup({});
  onChecked?: boolean;
  placeholder: string = 'Lea código nuevo';
  placeholder2: string = 'Lea código existente';
  codigosVinculos: any[] = [];

  constructor(
    private vinculosservice: VinculosService,
    private ventas: EditaCodigoService,
    private messageService: MessageService,
    private fb: FormBuilder,
    private db: BdServiceService,
    private products: RetornaProductoService
  ) { }

  ngOnInit() {
    this.data = this.fb.group({
      codigoInic: [null, Validators.required],
      codigoVinc: [null, Validators.required],
      activaAsoc: [null]
    });
    this.fecha_actual = format(this.date, 'yyyy-MM-dd HH:mm');
  }

  on_enter_codigo_producto(event: any): void {
    if (event.code == "Enter") {
      this.vinculosservice.funct_retorna_vinculos(this.data.value.codigoVinc).subscribe({
        next: data => {
          const objData = JSON.stringify(data);
          const obj = JSON.parse(objData);
          console.log("Obj:: ", obj);
          if (obj.length > 0) {
            console.log("Data:: ", data);
            this.data.get('codigoVinc')?.setValue(" ");
            this.data.get('codigoVinc')?.setValue(obj[0].codigoVinculo);
          } else {
            this.data.get('codigoVinc')?.setValue(this.data.value.codigoVinc);
          }
        },
        error: (error) => {
          this.messageService.add({ severity: 'error', summary: 'Error 1:', detail: error, life: 5000 });
          this.messageService.clear();
        }
      })
    }
  }

  funcRegistraVinculos() {
    if (this.data.invalid) {
      this.data.markAllAsTouched();
      for (const key in this.data.controls) {
        this.data.controls[key].markAsDirty();
      }
      this.messageService.add({ severity: 'warn', summary: 'Advertencia:', detail: 'Para crear in vinculo, debe completar todos los campos' });
      return;
    }

    if (this.onChecked == true) {
      this.ventas.func_activa_asociacion_unidad_s(this.data.value.codigoInic, this.onChecked).subscribe({
        next: data => {
          this.vinculosservice.functRegistraVinculosService(this.data.value).subscribe({
            next: (obj2) => {
              this.funct_actualiza_data_indexieBD();
              if (obj2.code != 409) {
                this.data.get('codigoInic')?.setValue('');
                const nextElement = (document.querySelector(`[formControlName="codigoInic"]`) as HTMLElement);
                nextElement.focus();
                this.messageService.add({ severity: 'success', summary: 'Informativo::', detail: 'Vinculo creado exitosamente', life: 3000 });
              } else {
                this.messageService.add({ severity: 'error', summary: 'Advertencia 1:', detail: obj2.msg, life: 3000 });
              }
            }, error: error => {
              this.messageService.add({ severity: 'error', summary: 'Advertencia 2:', detail: error, life: 3000 });
            }
          })
        }
      })
    } else {
      this.vinculosservice.functRegistraVinculosService(this.data.value).subscribe({
        next: (obj2) => {
          this.funct_actualiza_data_indexieBD();
          if (obj2.code != 409) {
            this.data.get('codigoInic')?.setValue('');
            const nextElement = (document.querySelector(`[formControlName="codigoInic"]`) as HTMLElement);
            nextElement.focus();
            this.messageService.add({ severity: 'success', summary: 'Informativo::', detail: 'Vinculo creado exitosamente', life: 3000 });
          } else {
            this.messageService.add({ severity: 'error', summary: 'Advertencia 1:', detail: obj2.msg, life: 3000 });
          }
        }
      })
    }
  }

  onEnterPressed(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      const nextElement = (document.querySelector(`[formControlName="codigoVinc"]`) as HTMLElement);
      nextElement.focus();
    }
  }

  onCheckboxChange(event: any) {
    if (event.checked == true) {
      this.onChecked = event.checked;
      this.placeholder = 'Lea código paquete';
      this.placeholder2 = 'Lea código unidad';
    } else {
      this.onChecked = false;
      this.placeholder = 'Lea código nuevo';
      this.placeholder2 = 'Lea código existente';
    }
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

  funct_elimina_vinculos() {
    this.codigosVinculos.push({
      codigoInicial: this.data.value.codigoInic,
      codigoVinculo: this.data.value.codigoVinc
    })
    this.vinculosservice.functEliminaVinculosService(this.codigosVinculos).subscribe({
      next: (obj2) => {
        this.funct_actualiza_data_indexieBD();
        if (obj2.affected > 0) {
          this.data.get('codigoInic')?.setValue('');
          this.data.get('codigoVinc')?.setValue('');
          const nextElement = (document.querySelector(`[formControlName="codigoVinc"]`) as HTMLElement);
          nextElement.focus();
          this.messageService.add({ severity: 'warn', summary: 'Advertencia:', detail: 'Vínculo eliminado exitosamente', life: 3000 });
        } else {
          this.messageService.add({ severity: 'error', summary: 'Advertencia:', detail: obj2.msg, life: 3000 });
        }
      }
    })
  }

}
