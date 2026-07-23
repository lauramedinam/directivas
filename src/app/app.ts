import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Tarea } from './componentes/tarea/tarea';
import { Cuadro } from './componentes/cuadro/cuadro';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Tarea, Cuadro],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('directivas');
}
