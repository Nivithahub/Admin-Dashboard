import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../services/user';
@Component({
  selector: 'app-dashboard',
  imports: [FormsModule,CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  searchText = '';
  selectedRole = 'All';
  totalUsers = 0;
  activeUsers = 0;

  users = [
    {
      name: 'Arun Kumar',
      email: 'arun@gmail.com',
      role: 'Admin',
      status: 'Active'
    },
    {
      name: 'Priya',
      email: 'priya@gmail.com',
      role: 'User',
      status: 'Active'
    },
    {
      name: 'Rahul',
      email: 'rahul@gmail.com',
      role: 'Manager',
      status: 'Inactive'
    },
    {
      name: 'Divya',
      email: 'divya@gmail.com',
      role: 'User',
      status: 'Active'
    }
  ];
  roles: any[] = [];
    constructor(private userService: User) {

    this.users = this.userService.getUsers();

    this.totalUsers = this.users.length;

    this.activeUsers =
      this.users.filter(user => user.status === 'Active').length;
      const savedRoles = localStorage.getItem('roles');

if (savedRoles) {
  this.roles = JSON.parse(savedRoles);
}
  }

  get filteredUsers() {
    return this.users.filter(user => {

      const matchesSearch =
        user.name.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesRole =
        this.selectedRole === 'All' ||
        user.role === this.selectedRole;

      return matchesSearch && matchesRole;
    });
  }
}
