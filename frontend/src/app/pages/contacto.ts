// frontend/src/app/pages/contacto.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

interface ContactoModelo {
  nombre: string;
  correo: string;
  telefono?: string;
  asunto: string;
  mensaje: string;
}

@Component({
  selector: 'app-contacto',
  standalone: true,
  templateUrl: './contacto.html',
  styleUrls: ['./contacto.css'],
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
})
export class ContactoComponent {
  modelo: ContactoModelo = {
    nombre: '',
    correo: '',
    telefono: '',
    asunto: '',
    mensaje: '',
  };

  cargando = false;

  constructor(private http: HttpClient) {}

  onSubmit(form: any) {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.cargando = true;

    this.http
      .post('http://localhost:4000/api/contactos', this.modelo)
      .subscribe({
        next: () => {
          alert('Mensaje enviado correctamente');
          this.cargando = false;
          form.resetForm();
          this.modelo = {
            nombre: '',
            correo: '',
            telefono: '',
            asunto: '',
            mensaje: '',
          };
        },
        error: (err) => {
          console.error('Error al enviar contacto', err);
          alert('Hubo un error al enviar el mensaje');
          this.cargando = false;
        },
      });
  }
}
