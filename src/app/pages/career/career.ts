// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-career',
//   imports: [],
//   templateUrl: './career.html',
//   styleUrl: './career.scss',
// })
// export class Career {}
import { Component } from '@angular/core';
import { CAREER } from '../../data/career';

@Component({
  selector: 'app-career',
  standalone: true,
  imports: [],
  templateUrl: './career.html',
  styleUrl: './career.scss'
})
export class Career {
  career = CAREER;
}