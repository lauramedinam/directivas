import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-titulo',
  imports: [FormsModule, CommonModule],
  templateUrl: './titulo.html',
  styleUrl: './titulo.css',
})
export class Titulo {
  title = 'Ejercicio 3 - Tamaño de titulo';
  esGrande = false;
  cambiarTamano() {
    this.esGrande = !this.esGrande;
  }
}
