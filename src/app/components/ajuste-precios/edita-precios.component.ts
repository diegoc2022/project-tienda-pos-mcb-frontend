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
  selector: 'app-edita-precios',
  templateUrl: './edita-precios.component.html',
  styleUrl: './edita-precios.component.scss'
})
export class EditaPreciosComponent {

  data: FormGroup = new FormGroup({});
  @ViewChild('codigo') codigo?: ElementRef;
  @ViewChild('precio') precio?: ElementRef;
  codigo_prod?: string;
  fecha_actual?: string;
  date: Date = new Date();
  habilitado: boolean = false;
  onChecked: boolean = false;
  placeholder: string = 'Lea código';
  placeholder2: string = 'Digite precio venta';

  constructor(
    private fb: FormBuilder,
    private retornaVinculos: VinculosService,
    private editar: EditaCodigoService,
    private messageService: MessageService,
    private db: BdServiceService,
    private products: RetornaProductoService
  ) { }

  ngOnInit(): void {
    this.data = this.fb.group({
      codigo: [null, Validators.required],
      precio: [null, Validators.required],
      check: [null, Validators.required]
    });
    this.habilitado = false;
    this.fecha_actual = format(this.date, 'yyyy-MM-dd HH:mm');
  }

  onEnterPressed(event: KeyboardEvent) {
    this.codigo_prod = '';
    if (event.key === 'Enter') {
      this.retornaVinculos.funct_retorna_vinculos(this.data.value.codigo).subscribe({
        next: data => {
          const objData = JSON.stringify(data);
          const obj = JSON.parse(objData);
          this.codigo_prod = obj[0].producto.codProd;
          this.precio?.nativeElement.focus();
        }
      })
    }
  }

  funct_edita_precios_c() {
    this.habilitado = true;
    if (this.onChecked == false) {
      this.editar.funct_edita_precio_ventas_s(this.codigo_prod, this.data.value.precio).subscribe({
        next: data => {
          this.funct_actualiza_data_indexieBD();
          this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Precio editado correctamente' });
          this.data.get('codigo')?.setValue('');
          this.data.get('precio')?.setValue('');
          setTimeout(() => {
            this.habilitado = false;
            const nextElement = (document.querySelector(`[formControlName="codigo"]`) as HTMLElement);
            nextElement.focus();
          }, 2000)
        }
      });
    } else {
      this.editar.funct_edita_precio_compras_s(this.codigo_prod, this.data.value.precio).subscribe({
        next: data => {
          this.funct_actualiza_data_indexieBD();
          this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Precio editado correctamente' });
          this.data.get('codigo')?.setValue('');
          this.data.get('precio')?.setValue('');
          setTimeout(() => {
            this.habilitado = false;
            this.onChecked = false;
            const nextElement = (document.querySelector(`[formControlName="codigo"]`) as HTMLElement);
            nextElement.focus();
          }, 2000)
        }
      });
    }

  }

  onCheckboxChange(event: any) {
    if (event.checked == true) {
      this.onChecked = event.checked;
      this.placeholder = 'Lea código';
      this.placeholder2 = 'Digite precio compra';
    } else {
      this.onChecked = false;
      this.placeholder = 'Lea código';
      this.placeholder2 = 'Digite precio venta';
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

          const prod = await this.db.productos.toArray();
          console.log('PRODUCTOS:', prod.length);

          const vinc = await this.db.vinculos.toArray();
          console.log('VINCULOS:', vinc);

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


