import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit {
  items: MenuItem[] = [];
  ngOnInit(): void {
    if (1) {
      this.items = [
        {
          label: 'Facturación',
          icon: 'pi pi-fw pi-dollar',
          items: [
            { label: 'Apertura de caja', icon: 'pi pi-fw pi-caret-right', routerLink: ['caja-apertura'] },
            { label: 'Cierre de caja', icon: 'pi pi-fw pi-caret-right', routerLink: ['cuadre-caja'] },
            { label: 'Realizar pagos', icon: 'pi pi-fw pi-caret-right', routerLink: ['pagos-consumos'] },
            { label: 'Consultar pagos', icon: 'pi pi-fw pi-caret-right', routerLink: ['pagos-detalles'] },
            { label: 'Consumo detalles', icon: 'pi pi-fw pi-caret-right', routerLink: ['detalle-consumo'] },
            { label: 'Facturación', icon: 'pi pi-fw pi-caret-right', routerLink: ['facturar'] }

          ]
        },
        /* {
          label: 'Compras',
          icon: 'pi pi-fw pi-folder-open',
          items: [
            { label: 'Entradas', icon: 'pi pi-fw pi-caret-right', routerLink: ['compras'] },
            { label: 'Facturas proveedor', icon: 'pi pi-fw pi-caret-right', routerLink: ['facturas'] },
            { label: 'Nuevo proveedor', icon: 'pi pi-fw pi-caret-right', routerLink: ['nuevo-proveedor'] }
          ]
        }, */
        {
          label: 'Maestros',
          icon: 'pi pi-desktop',
          items: [
            { label: 'Nuevo producto', icon: 'pi pi-fw pi-caret-right', routerLink: ['nuevo-producto'] },
            { label: 'Nuevo cliente', icon: 'pi pi-fw pi-caret-right', routerLink: ['nuevo-cliente'] }
            //{ label: 'Nuevo empleado', icon: 'pi pi-fw pi-caret-right', routerLink: ['nuevo-empleado'] },
            //{ label: 'Movimientos x mes', icon: 'pi pi-fw pi-caret-right', routerLink: ['movimientos'] },
            //{ label: 'Gastos operativos', icon: 'pi pi-fw pi-caret-right', routerLink: ['gastos'] },
            //{ label: 'Pago nómina', icon: 'pi pi-fw pi-caret-right', routerLink: ['nomina'] }
          ]
        },
        {
          label: 'Otros',
          icon: 'pi pi-book',
          items: [
            { label: 'Asociaciar productos', icon: 'pi pi-fw pi-caret-right', routerLink: ['vinculos'] },
            //{ label: 'Editar código.', icon: 'pi pi-fw pi-caret-right', routerLink: ['edita-codigos'] },
            { label: 'Ajuste de precios', icon: 'pi pi-fw pi-caret-right', routerLink: ['ajustar-precios'] },
            { label: 'Ajustar inventario', icon: 'pi pi-fw pi-caret-right', routerLink: ['ajustar-inventario'] },
            //{ label: 'Consultar productos.', icon: 'pi pi-fw pi-caret-right', routerLink: ['productos'] },
            //{ label: 'Realizar inventario', icon: 'pi pi-fw pi-caret-right', routerLink: ['inventario-web'] }
          ]
        },
        {
          label: 'Seguridad',
          icon: 'pi pi-fw pi-lock',
          items: [
            { label: 'Cerrar sesion', icon: 'pi pi-fw pi-caret-right', routerLink: ['salir'] }
          ]
        }
      ];
    }

  }
}
