import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { ProjectCardComponent } from '../../components/project-card/project-card.component';
import { ProjectService } from '../../services/project.service';

@Component({
  standalone: true,
  imports: [NgFor, ProjectCardComponent],
  template: `
    <div class="container" style="padding-top:22px;">
      <div class="card">
        <h2 style="margin:0 0 6px;">Projects</h2>
        <div style="opacity:.75;">Edit <code>ProjectService</code> to change content.</div>
      </div>

      <div class="grid cols2" style="margin-top:12px;">
        <app-project-card *ngFor="let p of projects" [project]="p"></app-project-card>
      </div>
    </div>
  `
})
export class ProjectsPageComponent {
  projects = this.projectService.getProjects();
  constructor(private projectService: ProjectService) {}
}
