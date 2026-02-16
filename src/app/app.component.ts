import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <div class="topbar">
      <div class="container" style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <div style="font-weight:800;">Rajesh Rajan</div>
          <div style="opacity:.75;font-size:13px;">Angular portfolio dashboard</div>
        </div>
        <nav style="display:flex;gap:8px;flex-wrap:wrap;">
          <a class="btn" routerLink="/">Home</a>
          <a class="btn primary" routerLink="/projects">Projects</a>
        </nav>
      </div>
    </div>

    <router-outlet></router-outlet>
  `
})
export class AppComponent {}
