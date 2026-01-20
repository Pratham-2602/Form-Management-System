import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Header } from './Mycomponent/header/header';
import { Footer } from './Mycomponent/footer/footer';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet,Header,Footer],
  template:` 
  <app-header></app-header>

    <div class="container mt-3">
      <router-outlet></router-outlet>
    </div>

    <app-footer></app-footer>
`
  })
export class App {}
