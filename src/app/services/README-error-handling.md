# Sistema de Manejo de Errores

Este sistema proporciona una forma centralizada y consistente de manejar errores en la aplicación sin usar @angular/material, utilizando PrimeNG.

## Características

- ✅ Manejo automático de errores HTTP
- ✅ Validación de formularios centralizada
- ✅ Mensajes de error personalizables
- ✅ Diferentes tipos de mensajes (error, warning, info, success)
- ✅ Interceptor HTTP automático
- ✅ Compatible con PrimeNG

## Archivos del Sistema

1. **`error-handler.service.ts`** - Servicio principal para manejo de errores
2. **`error.interceptor.ts`** - Interceptor HTTP para manejo automático
3. **`example-error-handling.component.ts`** - Componente de ejemplo

## Uso Básico

### 1. Inyectar el Servicio

```typescript
import { ErrorHandlerService } from '../services/error-handler.service';

constructor(private errorHandler: ErrorHandlerService) {}
```

### 2. Mostrar Mensajes

```typescript
// Error
this.errorHandler.showError('Mensaje de error');

// Advertencia
this.errorHandler.showWarning('Mensaje de advertencia');

// Información
this.errorHandler.showInfo('Mensaje informativo');

// Éxito
this.errorHandler.showSuccess('Operación exitosa');
```

### 3. Validar Formularios

```typescript
if (!this.errorHandler.validateForm(this.form, 'Mensaje personalizado')) {
  return;
}
```

### 4. Manejar Errores HTTP

```typescript
// El interceptor maneja automáticamente los errores HTTP
// Pero puedes manejarlos manualmente si es necesario:

this.http.get('/api/data').subscribe({
  next: (data) => {
    // Procesar datos
  },
  error: (error) => {
    this.errorHandler.handleHttpError(error, 'Mensaje personalizado');
  }
});
```

### 5. Manejar Errores de Negocio

```typescript
// Para errores específicos de tu aplicación
this.errorHandler.handleBusinessError(409, 'El usuario ya existe');
```

## Configuración de Mensajes

Puedes personalizar los mensajes con configuraciones adicionales:

```typescript
this.errorHandler.showError('Mensaje', {
  summary: 'Título personalizado',
  life: 10000, // Duración en ms
  closable: false
});
```

## Tipos de Error HTTP Soportados

- **400** - Solicitud incorrecta
- **401** - No autorizado
- **403** - Acceso denegado
- **404** - Recurso no encontrado
- **409** - Conflicto (recurso ya existe)
- **422** - Datos inválidos
- **500** - Error interno del servidor
- **503** - Servicio no disponible

## Migración desde Código Existente

### Antes (código actual):
```typescript
if (this.form.invalid) {
  this.form.markAllAsTouched();
  this.messageService.add({
    severity: 'error', 
    summary: 'Error:', 
    detail: 'Todos los campos son obligatorios'
  });
  return;
}
```

### Después (con el nuevo sistema):
```typescript
if (!this.errorHandler.validateForm(this.form, 'Todos los campos son obligatorios')) {
  return;
}
```

## Ventajas del Nuevo Sistema

1. **Consistencia** - Todos los errores se manejan de la misma forma
2. **Mantenibilidad** - Cambios centralizados en un solo lugar
3. **Reutilización** - No necesitas repetir código de validación
4. **Automatización** - Los errores HTTP se manejan automáticamente
5. **Personalización** - Fácil de personalizar según necesidades específicas

## Ejemplo Completo

```typescript
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlerService } from '../services/error-handler.service';

@Component({
  selector: 'app-mi-componente',
  template: `
    <p-toast></p-toast>
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <input formControlName="nombre" placeholder="Nombre">
      <button type="submit">Enviar</button>
    </form>
  `
})
export class MiComponente {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private errorHandler: ErrorHandlerService
  ) {
    this.form = this.fb.group({
      nombre: ['', Validators.required]
    });
  }

  onSubmit() {
    // Validación automática
    if (!this.errorHandler.validateForm(this.form)) {
      return;
    }

    // Procesar formulario
    this.errorHandler.showSuccess('Formulario enviado correctamente');
  }
}
``` 