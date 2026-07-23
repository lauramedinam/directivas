import { Component } from '@angular/core';

@Component({
  selector: 'app-elementos',
  imports: [],
  templateUrl: './elementos.html',
  styleUrl: './elementos.css',
})
export class Elementos {
  title = 'Ejercicio 4 - Elementos';
  elementos = ['Uno', 'Dos', 'Tres'];
  activado = false;
}
