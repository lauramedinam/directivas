import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-producto',
  imports: [],
  templateUrl: './producto.html',
  styleUrl: './producto.css',
})
export class Producto {
  title:string='EJERCICIO 8 - PRODUCTO';
  @Input() nombre: string = '';
  @Input() precio: number = 0;
  @Input() descripcion: string = '';
}
