import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { User } from '../services/user';

@Component({
  selector: 'app-reports',
  imports: [CommonModule],
  templateUrl: './reports.html',
  styleUrl: './reports.css',
})
export class Reports {

  users: any[] = [];

  totalUsers = 0;
  activeUsers = 0;
  inactiveUsers = 0;

  constructor(private userService: User) {

   
    this.users = this.userService.getUsers();

    this.calculateReports();
  }

  calculateReports() {

    this.totalUsers = this.users.length;

    this.activeUsers =
      this.users.filter(user => user.status === 'Active').length;

    this.inactiveUsers =
      this.users.filter(user => user.status === 'Inactive').length;
  }
}



