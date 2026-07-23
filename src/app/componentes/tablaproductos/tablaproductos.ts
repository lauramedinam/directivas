import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tablaproductos',
  imports: [CommonModule],
  templateUrl: './tablaproductos.html',
  styleUrl: './tablaproductos.css',
})
export class Tablaproductos {
  title:string=' EJERCCIO 10- TABLA DE PRODUCTOS'
  productos = [
    { nombre: 'Teclado',categoria:'Electronica', precio: 45.99, stock: true },
    { nombre: 'Mouse',categoria:'Electronica', precio: 15.99, stock: false },
    { nombre: 'Monitor',categoria:'Electronica', precio: 199.99, stock: true }
  ];
  
}
