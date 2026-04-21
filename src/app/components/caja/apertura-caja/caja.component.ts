import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { AperturaCajaService } from 'src/app/components/caja/apertura-caja/services/caja';

@Component({
  selector: 'app-caja',
  templateUrl: './caja.component.html',
  styleUrls: ['./caja.component.scss']
})
export class CajaComponent implements OnInit {
  formId: FormGroup = new FormGroup({});
  date: Date = new Date();
  fecha_actual: any = '';
  id_apertura: number = 0;
  user: any;


  constructor(
    private messageService: MessageService,
    private apertura: AperturaCajaService,
    private fb: FormBuilder
  ) { }

  ngOnInit() {
    this.formId = this.fb.group({
      base: [null, Validators.required]
    });
    this.fecha_actual = localStorage.getItem('fecha_apertura');
    this.user = localStorage.getItem('user');
  }

  funcAperturaCaja() {
    this.apertura.funct_retorna_apertura_caja(this.user).subscribe({
      next: data => {
        const obj = JSON.parse(JSON.stringify(data));
        const id_caja = Number(obj.id_caja) + 1
        const id = Number(obj.id)

        this.apertura.funct_apertura_caja(id, id_caja, this.formId.value.base).subscribe({
          next: obj => {
            const data = JSON.parse(JSON.stringify(obj));
            console.log("Data: ", data);

            this.fecha_actual = '';
            this.fecha_actual = data.fecha_registro.substring(0, 10)
            localStorage.setItem('id_caja', data.id_caja);
            localStorage.setItem('fecha_apertura', this.fecha_actual);
            this.formId.setValue({ base: 0 });
            this.messageService.add({ severity: 'success', summary: 'Informativo:', detail: 'Se ha creado nueva caja con id: ' + data.id });
          }
        })
      }
    })

  }

}
