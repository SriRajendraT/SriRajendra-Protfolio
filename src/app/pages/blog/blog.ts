// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-blog',
//   imports: [],
//   templateUrl: './blog.html',
//   styleUrl: './blog.scss',
// })
// export class Blog {}
import { Component } from '@angular/core';
import { BLOGS } from '../../data/blogs';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [],
  templateUrl: './blog.html',
  styleUrl: './blog.scss'
})
export class Blog {
  blogs = BLOGS;
}