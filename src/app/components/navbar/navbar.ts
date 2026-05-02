// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-navbar',
//   imports: [],
//   templateUrl: './navbar.html',
//   styleUrl: './navbar.scss',
// })
// export class Navbar {}
import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {
  isMenuOpen = signal(false);
  isDarkMode = signal(true);

  navItems = [
  { label: 'Home', route: '/', icon: '🏠' },
  { label: 'About', route: '/about', icon: '👤' },
  { label: 'Career', route: '/career', icon: '💼' },
  { label: 'Projects', route: '/projects', icon: '🧩' },
  { label: 'Travel', route: '/travel', icon: '✈️' },
  { label: 'Blog', route: '/blog', icon: '📝' },
  { label: 'Contact', route: '/contact', icon: '📩' }
];

  toggleMenu() {
    this.isMenuOpen.update(value => !value);
  }

  closeMenu() {
    this.isMenuOpen.set(false);
  }

  toggleTheme() {
    this.isDarkMode.update(value => !value);
    document.documentElement.classList.toggle('dark', this.isDarkMode());
  }
}