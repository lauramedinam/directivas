import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-semaforo',
  imports: [],
  templateUrl: './semaforo.html',
  styleUrl: './semaforo.css',
})
export class Semaforo {
  title:string="EJERCICIO 9 - SEMAFORO"
  @Input() estado: 'verde' | 'amarillo' | 'rojo' = 'rojo';
}
