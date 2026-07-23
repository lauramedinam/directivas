import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tarea',
  imports: [FormsModule, CommonModule],
  templateUrl: './tarea.html',
  styleUrl: './tarea.css',
})
export class Tarea {
  title = 'Ejercicio 1 - Tareas';
  tareas = [
    { nombre: 'Estudiar Angular', completada: false },
    { nombre: 'Hacer ejercicios', completada: false },
    { nombre: 'Practicar directivas', completada: false }
  ];

}
  
