import { Component , input } from '@angular/core';

@Component({
  selector: 'app-caja',
  imports: [],
  templateUrl: './caja.html',
  styleUrl: './caja.css',
})
export class Caja {
  title:string='EJERCICIO 6 - CAJA';
  colorFondo =input<string>('yellow');
}
