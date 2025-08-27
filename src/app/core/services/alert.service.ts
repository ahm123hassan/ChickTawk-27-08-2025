// alert.service.ts
import { Injectable } from '@angular/core';
import Swal, { SweetAlertIcon, SweetAlertResult } from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class AlertService {

  constructor() { }

  confirm(
    title: string,
    text: string,
    confirmButtonText: string = 'Ok',
    cancelButtonText: string = 'Cancel',
    icon: SweetAlertIcon = 'question' // or 'warning' if you want a default
  ): Promise<SweetAlertResult<any>> {
    return Swal.fire({
      title,
      text,
      icon,
      showCancelButton: true,
      confirmButtonColor: '#47642A',
      cancelButtonColor: '#d33',
      confirmButtonText,
      cancelButtonText
    });
  }

  showSuccess(message: string, title: string = 'Success') {
    return Swal.fire({
      icon: 'success',
      title,
      text: message,
      confirmButtonColor: '#47642A'
    });
  }

  showError(message: string, title: string = 'Error') {
    return Swal.fire({
      icon: 'error',
      title,
      text: message,
      confirmButtonColor: '#d33'
    });
  }

  showWarning(message: string, title: string = 'Warning') {
    return Swal.fire({
      icon: 'warning',
      title,
      text: message,
      confirmButtonColor: '#f0ad4e'
    });
  }

  showInfo(message: string, title: string = 'Info') {
    return Swal.fire({
      icon: 'info',
      title,
      text: message,
      confirmButtonColor: '#3085d6'
    });
  }
}
