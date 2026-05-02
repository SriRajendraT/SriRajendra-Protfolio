// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-about',
//   imports: [],
//   templateUrl: './about.html',
//   styleUrl: './about.scss',
// })
// export class About {}
import { Component } from '@angular/core';
import { SKILLS } from '../../data/skills';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  skills = SKILLS;
}