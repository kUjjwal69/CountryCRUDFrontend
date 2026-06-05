import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="container">
      <h1>Country CRUD</h1>
      <nav>
        <a routerLink="/countries" routerLinkActive="active">Countries</a>
        <a routerLink="/states" routerLinkActive="active">States</a>
        <a routerLink="/cities" routerLinkActive="active">Cities</a>
      </nav>
      <hr />
      <router-outlet />
    </div>
  `
})
export class AppComponent {}
