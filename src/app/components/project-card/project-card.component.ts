import { Component, Input } from '@angular/core';
import { NgFor } from '@angular/common';
import { Project } from '../../services/project.service';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [NgFor],
  template: `
    <div class="card">
      <h3 style="margin:0;">{{project.title}}</h3>
      <p style="opacity:.75;margin:10px 0 12px;">{{project.description}}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <span class="pill" *ngFor="let t of project.tags">{{t}}</span>
      </div>
    </div>
  `
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: Project;
}
