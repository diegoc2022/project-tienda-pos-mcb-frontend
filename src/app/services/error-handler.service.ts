import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';
import { HttpErrorResponse } from '@angular/common/http';

export interface ErrorConfig {
  severity?: 'error' | 'warn' | 'info' | 'success';
  summary?: string;
  detail?: string;
  life?: number;
  closable?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ErrorHandlerService {

  constructor(private messageService: MessageService) { }

  /**
   * Maneja errores HTTP de forma centralizada
   */
  handleHttpError(error: HttpErrorResponse, customMessage?: string): void {
    let errorMessage = customMessage || 'Ha ocurrido un error inesperado';

    if (error.error instanceof ErrorEvent) {
      // Error del lado del cliente
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Error del lado del servidor
      switch (error.status) {
        case 400:
          errorMessage = 'Solicitud incorrecta. Verifique los datos ingresados.';
          break;
        case 401:
          errorMessage = 'No autorizado. Debe iniciar sesión nuevamente.';
          break;
        case 403:
          errorMessage = 'Acceso denegado. No tiene permisos para esta acción.';
          break;
        case 404:
          errorMessage = 'Recurso no encontrado.';
          break;
        case 409:
          errorMessage = 'Conflicto: El recurso ya existe.';
          break;
        case 422:
          errorMessage = 'Datos inválidos. Verifique la información.';
          break;
        case 500:
          errorMessage = 'Error interno del servidor. Intente más tarde.';
          break;
        case 503:
          errorMessage = 'Servicio no disponible temporalmente.';
          break;
        default:
          errorMessage = `Error ${error.status}: ${error.message}`;
      }
    }

    this.showError(errorMessage);
  }

  /**
   * Muestra un mensaje de error
   */
  showError(message: string, config?: Partial<ErrorConfig>): void {
    this.messageService.add({
      severity: 'error',
      summary: config?.summary || 'Error',
      detail: message,
      life: config?.life || 5000,
      closable: config?.closable !== false
    });
  }

  /**
   * Muestra un mensaje de advertencia
   */
  showWarning(message: string, config?: Partial<ErrorConfig>): void {
    this.messageService.add({
      severity: 'warn',
      summary: config?.summary || 'Advertencia',
      detail: message,
      life: config?.life || 4000,
      closable: config?.closable !== false
    });
  }

  /**
   * Muestra un mensaje de información
   */
  showInfo(message: string, config?: Partial<ErrorConfig>): void {
    this.messageService.add({
      severity: 'info',
      summary: config?.summary || 'Información',
      detail: message,
      life: config?.life || 3000,
      closable: config?.closable !== false
    });
  }

  /**
   * Muestra un mensaje de éxito
   */
  showSuccess(message: string, config?: Partial<ErrorConfig>): void {
    this.messageService.add({
      severity: 'success',
      summary: config?.summary || 'Éxito',
      detail: message,
      life: config?.life || 3000,
      closable: config?.closable !== false
    });
  }

  /**
   * Valida formularios y muestra errores
   */
  validateForm(form: any, customMessage?: string): boolean {
    if (form.invalid) {
      form.markAllAsTouched();
      for (const key in form.controls) {
        form.controls[key].markAsDirty();
      }
      this.showError(customMessage || 'Todos los campos obligatorios deben ser completados');
      return false;
    }
    return true;
  }

  /**
   * Maneja errores específicos de negocio
   */
  handleBusinessError(errorCode: number, errorMessage: string): void {
    switch (errorCode) {
      case 409:
        this.showWarning(errorMessage, { summary: 'Conflicto' });
        break;
      case 422:
        this.showError(errorMessage, { summary: 'Datos Inválidos' });
        break;
      default:
        this.showError(errorMessage);
    }
  }

  /**
   * Limpia todos los mensajes
   */
  clearMessages(): void {
    this.messageService.clear();
  }
} 