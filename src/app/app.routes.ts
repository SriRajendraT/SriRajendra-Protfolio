// import { Routes } from '@angular/router';

// export const routes: Routes = [];
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Career } from './pages/career/career';
import { Projects } from './pages/projects/projects';
import { Travel } from './pages/travel/travel';
import { Blog } from './pages/blog/blog';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'career', component: Career },
  { path: 'projects', component: Projects },
  { path: 'travel', component: Travel },
  { path: 'blog', component: Blog },
  { path: 'contact', component: Contact },
];