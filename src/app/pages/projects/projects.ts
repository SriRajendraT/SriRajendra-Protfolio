// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-projects',
//   imports: [],
//   templateUrl: './projects.html',
//   styleUrl: './projects.scss',
// })
// export class Projects {}
import { Component } from '@angular/core';
import { PROJECTS } from '../../data/projects';
import { ProjectCard } from '../../components/project-card/project-card';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ProjectCard],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects {
  projects = PROJECTS;
}