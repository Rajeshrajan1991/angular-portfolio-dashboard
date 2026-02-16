import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container" style="padding-top:22px;">
      <div class="card">
        <h1 style="margin:0 0 6px;">Portfolio Dashboard</h1>
        <div style="opacity:.75;">Routing + services + reusable components.</div>
        <div style="margin-top:14px;">
          <span class="pill">Angular</span><span class="pill">Standalone</span><span class="pill">Service</span>
        </div>
        <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;">
          <a class="btn primary" routerLink="/projects">View projects</a>
        </div>
      </div>
    </div>
  `
})
export class HomePageComponent {}
