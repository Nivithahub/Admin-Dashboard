import { Component } from '@angular/core';
import { User } from '../services/user';

@Component({
  selector: 'app-analytics',
  imports: [],
  templateUrl: './analytics.html',
  styleUrl: './analytics.css',
})
export class Analytics {

   users: any[] = [];

  totalUsers = 0;
  activeUsers = 0;
  inactiveUsers = 0;
  adminUsers = 0;
  managerUsers = 0;
  normalUsers = 0;

  constructor(private userService: User) {
 
    this.users = this.userService.getUsers();

    this.calculateAnalytics();
  }

  calculateAnalytics() {

    this.totalUsers = this.users.length;

    this.activeUsers = this.users.filter(
      user => user.status === 'Active'
    ).length;

    this.inactiveUsers = this.users.filter(
      user => user.status === 'Inactive'
    ).length;

    this.adminUsers = this.users.filter(
      user => user.role === 'Admin'
    ).length;

    this.managerUsers = this.users.filter(
      user => user.role === 'Manager'
    ).length;

    this.normalUsers = this.users.filter(
      user => user.role === 'User'
    ).length;
  }

}
