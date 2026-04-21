import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { ErrorHandlerService } from '../services/error-handler.service';

@Component({
  selector: 'app-example-error-handling',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule
  ],
  template: `
    <p-toast></p-toast>
    
    <div class="container">
      <h2>Ejemplo de Manejo de Errores</h2>
      
      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label for="name">Nombre:</label>
          <input 
            id="name" 
            type="text" 
            pInputText 
            formControlName="name"
            placeholder="Ingrese su nombre"
          >
        </div>
        
        <div class="form-group">
          <label for="email">Email:</label>
          <input 
            id="email" 
            type="email" 
            pInputText 
            formControlName="email"
            placeholder="Ingrese su email"
          >
        </div>
        
        <div class="buttons">
          <button 
            pButton 
            type="submit" 
            label="Enviar" 
            class="p-button-success"
            [disabled]="form.invalid"
          ></button>
          
          <button 
            pButton 
            type="button" 
            label="Simular Error HTTP" 
            class="p-button-danger"
            (click)="simulateHttpError()"
          ></button>
          
          <button 
            pButton 
            type="button" 
            label="Mostrar Diferentes Mensajes" 
            class="p-button-info"
            (click)="showDifferentMessages()"
          ></button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 600px;
      margin: 0 auto;
    }
    
    .form-group {
      margin-bottom: 15px;
    }
    
    .form-group label {
      display: block;
      margin-bottom: 5px;
      font-weight: bold;
    }
    
    .form-group input {
      width: 100%;
      padding: 8px;
      border: 1px solid #ccc;
      border-radius: 4px;
    }
    
    .buttons {
      margin-top: 20px;
    }
    
    .buttons button {
      margin-right: 10px;
    }
  `]
})
export class ExampleErrorHandlingComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private errorHandler: ErrorHandlerService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit(): void {
    // Usar el servicio de validación de formularios
    if (!this.errorHandler.validateForm(this.form, 'Por favor complete todos los campos correctamente')) {
      return;
    }

    // Simular envío exitoso
    this.errorHandler.showSuccess('Formulario enviado correctamente');
    
    // Limpiar formulario
    this.form.reset();
  }

  simulateHttpError(): void {
    // Simular diferentes tipos de errores HTTP
    const errors = [
      { status: 400, message: 'Solicitud incorrecta' },
      { status: 401, message: 'No autorizado' },
      { status: 404, message: 'Recurso no encontrado' },
      { status: 409, message: 'Conflicto: El recurso ya existe' },
      { status: 500, message: 'Error interno del servidor' }
    ];

    const randomError = errors[Math.floor(Math.random() * errors.length)];
    
    // Crear un error HTTP simulado
    const httpError = {
      status: randomError.status,
      message: randomError.message,
      error: new Error(randomError.message)
    } as any;

    this.errorHandler.handleHttpError(httpError);
  }

  showDifferentMessages(): void {
    // Mostrar diferentes tipos de mensajes
    this.errorHandler.showError('Este es un mensaje de error');
    
    setTimeout(() => {
      this.errorHandler.showWarning('Este es un mensaje de advertencia');
    }, 1000);
    
    setTimeout(() => {
      this.errorHandler.showInfo('Este es un mensaje informativo');
    }, 2000);
    
    setTimeout(() => {
      this.errorHandler.showSuccess('Este es un mensaje de éxito');
    }, 3000);
  }
} 