import { Injectable } from '@angular/core';

export interface Project {
  title: string;
  tags: string[];
  description: string;
}

@Injectable({ providedIn: 'root' })
export class ProjectService {
  getProjects(): Project[] {
    return [
      { title: 'Orders Microservice', tags: ['Java', 'Spring Boot', 'REST'], description: 'Sample microservice you can deploy as a backend.' },
      { title: 'Kafka Demo', tags: ['Java', 'Kafka', 'Spring'], description: 'Producer/consumer demo with Docker Compose.' },
      { title: 'DSA Practice', tags: ['Core Java', 'JUnit'], description: 'Algorithms & data structures with unit tests.' }
    ];
  }
}
