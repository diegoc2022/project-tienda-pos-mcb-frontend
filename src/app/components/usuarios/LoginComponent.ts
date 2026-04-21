import { Component, ElementRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { LoginService } from './services/login.service';
import { MessageService } from 'primeng/api';
import { BdServiceService } from '../dexie/bd.service';
import { RetornaProductoService } from '../productos/services/retorna_productos.service';
import { forkJoin } from 'rxjs';
import { Productos, Vinculos } from '../dexie/bd.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})

export class LoginComponent implements OnInit {
  formLogin: FormGroup = new FormGroup({});
  data: any[] = [];
  onChecked: boolean = false;
  @ViewChild('username') username?: ElementRef;
  @ViewChild('password') password?: ElementRef;
  localIps: string[] = [];
  visible: boolean = false;
  progress = signal(0);
  interval: any = null;
  private messageService = inject(MessageService);


  constructor(
    private fb: FormBuilder,
    private router: Router,
    private loginService: LoginService,
    private db: BdServiceService,
    private products: RetornaProductoService
  ) { }


  ngOnInit(): void {
    this.formLogin = this.fb.group({
      user: ['', Validators.required],
      passw: ['', Validators.required],
      acceso: ['', Validators.required]
    });

    this.loginService.funct_retorna_ip_s()
      .then(ips => this.localIps = ips)
      .catch(err => this.localIps = [err]);
  }


  async funcLogin() {
    const logindata = {
      user: this.formLogin.value.user,
      clave: this.formLogin.value.passw
    }

    if (this.formLogin.invalid) {
      this.formLogin.markAllAsTouched();
      for (const key in this.formLogin.controls) {
        this.formLogin.controls[key].markAsDirty();
      }
      return;
    }

    this.showSppiner();

    this.loginService.funcRetornaUsuario(logindata.user, logindata.clave).subscribe({
      next: data => {
        const dataObj = JSON.parse(JSON.stringify(data));
        if (this.onChecked == false) {
          this.messageService.clear('confirm');
          localStorage.setItem('user', dataObj.data.user);
          localStorage.setItem('token', dataObj.data.token);
          this.router.navigate(['/menu']);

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
                localStorage.setItem('prod', prod.length.toString())

                const vinc = await this.db.vinculos.toArray();
                localStorage.setItem('vinc', vinc.length.toString())

                console.log('✔️ Datos sincronizados correctamente');

              } catch (error) {
                console.error('❌ Error guardando en Dexie', error);
              }

            },
            error: (err) => {
              console.error('❌ Error en API', err);
            }
          });

        } else {
          localStorage.setItem('user', dataObj.data.user);
          localStorage.setItem('token', dataObj.data.toke);
          this.router.navigate(['/inventario-web']);
        }

      }, error: (err) => {
        this.messageService.clear('confirm');
        console.error('Error:', err);
      },
    })

  }

  onEnterPressed(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.password?.nativeElement.focus();
    }
  }

  onCheckboxChange(event: any) {
    if (event.checked == true) {
      this.onChecked = true;
    } else {
      this.onChecked = false;
    }
  }

  showSppiner() {
    this.messageService.add({
      key: 'confirm',
      severity: 'info',
      sticky: true,
      closable: true
    });
  }

}
