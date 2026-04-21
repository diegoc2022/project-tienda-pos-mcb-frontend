import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/usuarios/LoginComponent';
import { ProductosComponent } from "./components/productos/productos.component";
import { MenuComponent } from './components/menu/menu.component';
import { VinculosComponent } from './components/vinculos/vinculos.component';
import { CajaComponent } from './components/caja/apertura-caja/caja.component';
import { CuadreCajaComponent } from './components/caja/cuadre-caja/cuadre-caja.component';
import { ComprasComponent } from './components/compras/compras.component';
import { authGuard } from './auth.guard';
import { CerrarSesionComponent } from './components/cerrar-sesion/cerrar-sesion.component';
import { ProveedoresComponent } from './components/proveedores/proveedores.component';
import { EditaCodigosComponent } from './components/edita-codigos/edita-codigos.component';

import { EditaPreciosComponent } from './components/ajuste-precios/edita-precios.component';
import { EditaCantidadComponent } from './components/ajuste-inventario/edita-cantidad.component';
import { FormVentas1Component } from './components/ventas/FormVentas1/formventas1.component';
import { Error404Component } from './components/error404/error404.component';
import { DownloadsComponent } from './components/downloads/downloads.component';
import { ClientesComponent } from './components/clientes/clientes.component';
import { MigrarVentasComponent } from './components/migrar-ventas/migrar-ventas.component';
import { VentasXCobrarComponent } from './components/ventas-x-cobrar/ventas-x-cobrar.component';
import { FacturasComponent } from './components/facturas/facturas.component';
import { GastosComponent } from './components/gastos/gastos.component';
import { RegistrosComponent } from './components/registros/registros.component';
import { ConsultarPagosComponent } from './components/consultar-pagos/consultar-pagos.component';
import { NominaComponent } from './components/nomina/nomina.component';
import { EmpleadosComponent } from './components/empleados/empleados.component';
import { ConsumoComponent } from './components/consumo/consumo.component';
import { MovimientosComponent } from './components/ventas-movimientos/movimientos.component';
import { InventarioWebComponent } from './components/inventario-web/inventario-web.component';


const routes: Routes = [
  { path: '', title: 'login', component: LoginComponent },
  { path: '', redirectTo: '/', pathMatch: 'full' },
  { path: 'inventario-web', title: 'Inventario', component: InventarioWebComponent, canActivate: [authGuard] },
  {
    path: 'menu', title: 'menu', component: MenuComponent, canActivate: [authGuard],
    children: [
      {
        path: 'nuevo-producto', title: 'Nuevo producto', component: ProductosComponent
      },
      {
        path: 'caja-apertura', title: 'Apertura de caja', component: CajaComponent
      },
      {
        path: 'compras', title: 'Compras', component: ComprasComponent
      },
      {
        path: 'cuadre-caja', title: 'Cierre de caja', component: CuadreCajaComponent
      },
      {
        path: 'facturar', title: 'Facturación', component: FormVentas1Component
      },
      {
        path: 'vinculos', title: 'Vinculos', component: VinculosComponent
      },
      {
        path: 'nuevo-proveedor', title: 'Proveedor', component: ProveedoresComponent
      },
      {
        path: 'nuevo-cliente', title: 'Crear cliente', component: ClientesComponent
      },
      {
        path: 'salir', component: CerrarSesionComponent
      },
      {
        path: 'movimientos', title: 'Movimientos', component: MovimientosComponent
      },
      {
        path: 'edita-codigos', title: 'Editar código', component: EditaCodigosComponent
      },
      {
        path: 'ajustar-precios', title: 'Ajustar precios', component: EditaPreciosComponent
      },
      {
        path: 'ajustar-inventario', title: 'Ajustar inventario', component: EditaCantidadComponent
      },
      {
        path: 'downloads', title: 'Descargas', component: DownloadsComponent
      },
      {
        path: 'migrar', title: 'Migrar ventas', component: MigrarVentasComponent,
      },
      {
        path: 'pagos-consumos', title: 'Pagos consumos', component: VentasXCobrarComponent,
      },
      {
        path: 'facturas', title: 'Consultar facturas', component: FacturasComponent,
      },
      {
        path: 'gastos', title: 'Gastos', component: GastosComponent,
      },
      {
        path: 'productos', title: 'Productos BD', component: RegistrosComponent,
      },
      {
        path: 'pagos-detalles', title: 'Consultar pagos', component: ConsultarPagosComponent,
      },
      {
        path: 'nomina', title: 'Pago nómina', component: NominaComponent,
      },
      {
        path: 'nuevo-empleado', title: 'Empleados', component: EmpleadosComponent,
      },
      {
        path: 'detalle-consumo', title: 'Detalle consumo', component: ConsumoComponent,
      },
      {
        path: 'inventario-web', title: 'Inventario', component: InventarioWebComponent,
      }
    ],
  },
  { path: '**', title: 'Page-no-found-component', component: Error404Component },


];

@NgModule({
  imports: [
    RouterModule.forRoot(routes)
  ],
  exports: [RouterModule]

})
export class AppRoutingModule {

}
