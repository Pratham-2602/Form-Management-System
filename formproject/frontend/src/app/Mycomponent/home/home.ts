import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <h2>Welcome to the Home Page</h2>
    <p>This is the home content loaded via Angular Router.</p>
  `
})
export class HomeComponent {}
