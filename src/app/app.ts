import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Tarea } from './componentes/tarea/tarea';
import { Cuadro } from './componentes/cuadro/cuadro';
import { Titulo } from './componentes/titulo/titulo';
import { Elementos } from './componentes/elementos/elementos';
import { Estilos } from './componentes/estilos/estilos';
import { Caja } from './componentes/caja/caja';
import { Temas } from './componentes/temas/temas';
import { Producto } from './componentes/producto/producto';
import { Semaforo } from './componentes/semaforo/semaforo';
import { Tablaproductos } from './componentes/tablaproductos/tablaproductos';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Tarea, Cuadro, Titulo, Elementos, Estilos, Caja, Temas, Producto, Semaforo,Tablaproductos],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('directivas');
}
