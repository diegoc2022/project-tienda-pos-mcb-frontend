import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { format } from 'date-fns';
import { MessageService } from 'primeng/api';
import { EditaCodigoService } from 'src/app/components/ventas/services/edita-codigo.service';
import { VinculosService } from 'src/app/components/vinculos/services/vinculos.service';
import { BdServiceService, Productos, Vinculos } from '../dexie/bd.service';
import { RetornaProductoService } from '../productos/services/retorna_productos.service';
import { forkJoin } from 'rxjs';


@Component({
  selector: 'app-edita-cantidad',
  templateUrl: './edita-cantidad.component.html',
  styleUrl: './edita-cantidad.component.scss'
})
export class EditaCantidadComponent implements OnInit {

  data: FormGroup = new FormGroup({});
  codigo_prod?: string;
  fecha_actual?: string;
  date: Date = new Date();
  habilitado: boolean = false;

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
      cantidad: [null, Validators.required]
    });
    this.habilitado = false;
    this.fecha_actual = format(this.date, 'yyyy-MM-dd HH:mm');
  }


  functEditaCantidad() {
    this.habilitado = true;
    this.editar.funct_edita_existencia_s(this.codigo_prod, this.data.value.cantidad).subscribe({
      next: data => {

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


        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Cantidad editada correctamente' });
        this.data.get('codigo')?.setValue('');
        this.data.get('cantidad')?.setValue('');
        setTimeout(() => {
          this.habilitado = false;
          const nextElement = (document.querySelector(`[formControlName="codigo"]`) as HTMLElement);
          nextElement.focus();
        }, 2000)

      }
    });

  }

  onEnterPressed(event: KeyboardEvent) {
    this.codigo_prod = '';
    if (event.key === 'Enter') {
      this.retornaVinculos.funct_retorna_vinculos(this.data.value.codigo).subscribe({
        next: data => {
          const obj = JSON.stringify(data);
          const obj2 = JSON.parse(obj);
          this.codigo_prod = '';
          this.codigo_prod = obj2[0].producto.codProd;
          const nextElement = (document.querySelector(`[formControlName="cantidad"]`) as HTMLElement);
          nextElement.focus();
        }
      })
    }
  }

}
