// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-travel',
//   imports: [],
//   templateUrl: './travel.html',
//   styleUrl: './travel.scss',
// })
// export class Travel {}
import { Component } from '@angular/core';
import { TRAVEL_DIARIES } from '../../data/travel';

@Component({
  selector: 'app-travel',
  standalone: true,
  imports: [],
  templateUrl: './travel.html',
  styleUrl: './travel.scss'
})
export class Travel {
  travels = TRAVEL_DIARIES;
}