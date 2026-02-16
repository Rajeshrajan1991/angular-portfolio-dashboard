import { ProjectService } from './project.service';

describe('ProjectService', () => {
  it('should return projects', () => {
    const svc = new ProjectService();
    expect(svc.getProjects().length).toBeGreaterThan(0);
  });
});
