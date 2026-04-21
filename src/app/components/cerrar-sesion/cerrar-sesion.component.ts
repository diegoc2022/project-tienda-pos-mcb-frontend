import { Component } from '@angular/core';
import { Router } from '@angular/router';
import * as Swal from 'sweetalert2';
import { BdServiceService } from '../dexie/bd.service';

@Component({
  selector: 'app-cerrar-sesion',
  templateUrl: './cerrar-sesion.component.html',
  styleUrl: './cerrar-sesion.component.scss'
})
export class CerrarSesionComponent {
  constructor(
    private router: Router,
    private db: BdServiceService,

  ) { }

  functCerrarSesion() {
    Swal.default.fire({
      title: '¿Está seguro?',
      text: '¿Desea cerrar sesión?',
      icon: 'warning',
      width: '330px',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Aceptar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('prod');
        localStorage.removeItem('vinc');
        setTimeout(() => {
          this.router.navigate(['/']);
          this.db.delete();
          window.location.reload();

        }, 1000);
      }
    });

  }



}
