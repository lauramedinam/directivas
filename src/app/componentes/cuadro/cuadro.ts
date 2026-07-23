import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cuadro',
  imports: [CommonModule, FormsModule],
  templateUrl: './cuadro.html',
  styleUrl: './cuadro.css',
})
export class Cuadro {
  title: string = 'EJERCICIO 2 - CUADRO';
  texto: string = '';
  limitemax: number = 10;
  

}
