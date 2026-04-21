import { PagosService } from './components/ventas-x-cobrar/services/pagos.service';
import { ComprasHistoricoService } from './components/compras/services/compras-historico.service';
import { EditaCodigoService } from './components/ventas/services/edita-codigo.service';
import { InventarioService } from './components/inventario-web/services/inventario.service';
import { RegistraVentasHistoricosService } from './components/ventas/services/registra_ventas_historicos.service';
import { EliminaDataTemporalService } from './components/ventas/services/elimina-data-temporal.service';
import { ComprasFacturasService } from './components/compras/services/compras_facturas.service';
import { ComprasService } from './components/compras/services/compras.service';
import { ImprimeCuadreCajaService } from './components/caja/cuadre-caja/services/imprime-cuadre-caja.service';
import { AperturaCajaService } from './components/caja/apertura-caja/services/caja';
import { VinculosService } from './components/vinculos/services/vinculos.service';
import { BehaviorSubjectotrasVentasService } from './components/behaviorSubject/behaviorsubjectotrasventas.service';
import { VehaviorCuadreCajaService } from './components/behaviorSubject/behaviorcuadrecaja.service';
import { CloseVentasService } from './components/ventas/services/close-ventas.service';
import { ImprimeFacturasService } from './components/ventas-facturas/services/imprime-facturas.service';
import { RetornaComprasService } from './components/compras/services/retorna-compras.service';

//Modulos
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { MenubarModule } from 'primeng/menubar';
import { CommonModule } from '@angular/common';
import { ToastModule } from 'primeng/toast';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TabViewModule } from 'primeng/tabview';
import { SplitterModule } from 'primeng/splitter';
import { TableModule } from 'primeng/table';
import { DropdownModule } from 'primeng/dropdown';
import { InputNumberModule } from 'primeng/inputnumber';
import { DialogModule } from 'primeng/dialog';
import { AvatarModule } from 'primeng/avatar';
import { CalendarModule } from 'primeng/calendar';
import { MultiSelectModule } from 'primeng/multiselect';
import { CheckboxModule } from 'primeng/checkbox';
import { AutoFocusModule } from 'primeng/autofocus';
import { ZXingScannerModule } from '@zxing/ngx-scanner';
import { ProgressBarModule } from 'primeng/progressbar';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

// Componentes
import { LoginComponent } from './components/usuarios/LoginComponent';
import { ProductosComponent } from './components/productos/productos.component';
import { CajaComponent } from './components/caja/apertura-caja/caja.component';
import { MenuComponent } from './components/menu/menu.component';
import { ConfirmationService, MessageService } from 'primeng/api';
import { FormVentas1Component } from './components/ventas/FormVentas1/formventas1.component';
import { ProveedoresComponent } from './components/proveedores/proveedores.component';
import { OtrasVentasComponent } from './components/otras-ventas/otras-ventas1/otras-ventas.component';
import { CerrarSesionComponent } from './components/cerrar-sesion/cerrar-sesion.component';
//Servicios//
import { ProductosService } from './components/productos/services/crea_productos.service';
import { ProveedoresService } from './components/proveedores/services/proveedores.service';
import { RegistraVentaProductosService } from './components/ventas/services/registra_ventas.service';
import { RetornaVentasService } from './components/ventas/services/retorna_ventas.service';
import { UpdateVentasService } from './components/ventas/services/edita_ventas.service';
import { EliminaVentasService } from './components/ventas/services/elimina_ventas.service';
import { BehaviorSubjectService } from './components/behaviorSubject/behaviorsubject.service';
import { BuscaProductosComponent } from './components/busca-productos/busca-prod1/busca-productos.component';
import { DialogVentasFacturas1Component } from './components/ventas-facturas/dialog-facturas1/dialog-ventas-facturas1.component';
import { VinculosComponent } from './components/vinculos/vinculos.component';
import { CuadreCajaComponent } from './components/caja/cuadre-caja/cuadre-caja.component';
import { IdSecuenciaService } from './components/secuencia/services/id_secuencia.service';
import { EditaCodigosComponent } from './components/edita-codigos/edita-codigos.component';
import { EditaVentaProductoService } from './components/ventas/services/edita-venta-producto.service';
import { EditaPreciosComponent } from './components/ajuste-precios/edita-precios.component';
import { EditaCantidadComponent } from './components/ajuste-inventario/edita-cantidad.component';
import { Error404Component } from './components/error404/error404.component';
import { DownloadsService } from './components/downloads/services/downloads.service';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { AutoComplete } from 'primeng/autocomplete';
import { ImprimeVentasPorCobrarService } from './components/ventas-x-cobrar/services/imprime-ventas-x-cobrar.service';
import { RetornaProductoService } from './components/productos/services/retorna_productos.service';
import { GastosServices } from './components/gastos/services/gastos.service';
import { EmpleadosService } from './components/empleados/services/empleados.service';
import { NominaService } from './components/nomina/services/nomina.service';

// Servicios de manejo de errores
import { ErrorHandlerService } from './services/error-handler.service';
import { ErrorInterceptor } from './interceptors/error.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    ProductosComponent,
    CajaComponent,
    MenuComponent,
    FormVentas1Component,
    ProveedoresComponent,
    OtrasVentasComponent,
    BuscaProductosComponent,
    DialogVentasFacturas1Component,
    VinculosComponent,
    CuadreCajaComponent,
    EditaCodigosComponent,
    CerrarSesionComponent,
    EditaCodigosComponent,
    EditaPreciosComponent,
    EditaCantidadComponent,
    Error404Component
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    AppRoutingModule,
    MenubarModule,
    HttpClientModule,
    CommonModule,
    BrowserAnimationsModule,
    ToastModule,
    TabViewModule,
    SplitterModule,
    TableModule,
    DropdownModule,
    InputNumberModule,
    DialogModule,
    AvatarModule,
    CalendarModule,
    MultiSelectModule,
    CheckboxModule,
    AutoFocusModule,
    ZXingScannerModule,
    ProgressBarModule,
    ProgressSpinnerModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorInterceptor,
      multi: true
    },
    ErrorHandlerService,
    ImprimeVentasPorCobrarService,
    PagosService,
    ComprasHistoricoService,
    EditaCodigoService,
    InventarioService,
    RegistraVentasHistoricosService,
    EliminaDataTemporalService,
    ComprasFacturasService,
    ComprasService,
    EditaVentaProductoService,
    ImprimeCuadreCajaService,
    AperturaCajaService,
    VinculosService,
    BehaviorSubjectotrasVentasService,
    VehaviorCuadreCajaService,
    CloseVentasService,
    ImprimeFacturasService,
    RetornaComprasService,
    BehaviorSubjectService,
    EliminaVentasService,
    UpdateVentasService,
    RetornaVentasService,
    ProveedoresService,
    MessageService,
    RetornaProductoService,
    ProductosService,
    RegistraVentaProductosService,
    ConfirmationService,
    IdSecuenciaService,
    DownloadsService,
    provideAnimationsAsync(),
    AutoComplete,
    GastosServices,
    EmpleadosService,
    NominaService
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  bootstrap: [AppComponent]
})
export class AppModule { }
