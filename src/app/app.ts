import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CatCard } from './cat-card/cat-card';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CatCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tarjetas');
}
