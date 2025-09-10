import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

import { ClimaService } from './clima'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FormsModule,
    HttpClientModule,
    CommonModule
  ],
  templateUrl: './app.html', 
  styleUrl: './app.css'
})
export class App {
  ciudad: string = '';
  datosClima: any;

  constructor(private climaService: ClimaService) {}

  buscarClima(): void {
    this.climaService.getClima(this.ciudad).subscribe({
      next: (data) => {
        this.datosClima = data;
        console.log(this.datosClima);
      },
      error: (error) => {
        console.error('Error al obtener el clima:', error);
      }
    });
  }
}