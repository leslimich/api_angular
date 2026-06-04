import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  edad = 12;
  student ="leslie michelle";
  protected readonly title = signal('my-shop');

  hello() {
    alert('¡Hola Grupo 3601!');
  }
}
