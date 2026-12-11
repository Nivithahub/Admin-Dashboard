import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from './sidebar/sidebar';
import { Navbar } from './navbar/navbar';
import { Dashboard } from './dashboard/dashboard';
import { Users } from './users/users';

@Component({
  selector: 'app-root',
  imports: [Sidebar,Navbar,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('admin-dashboard');
}
