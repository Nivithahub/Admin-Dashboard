import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../services/user';

@Component({
  selector: 'app-users',
  imports: [FormsModule,CommonModule],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {
   showForm = false;
   searchText = '';
selectedRole = 'All';
selectedStatus = 'All';

  user = {
    name: '',
    email: '',
    role: 'User',
    status: 'Active'
  };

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
  editingUser: any = null;
  roles: any[] = [];
  constructor(private userService: User) {
    this.users = this.userService.getUsers();

 const savedRoles = localStorage.getItem('roles');
if (savedRoles) {
  this.roles = JSON.parse(savedRoles);
}
  }
  openForm() {
    this.editingUser = null;

  this.user = {
    name: '',
    email: '',
    role: 'User',
    status: 'Active'
  };
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
  }

  addUser() {

    this.userService.addUser({
  name: this.user.name,
  email: this.user.email,
  role: this.user.role,
  status: this.user.status
});

this.users = this.userService.getUsers();


    this.user = {
      name: '',
      email: '',
      role: 'User',
      status: 'Active'
    };

    this.showForm = false;
  }
 deleteUser(userToDelete: any) {
  this.userService.deleteUser(userToDelete);
  this.users = this.userService.getUsers();
}


editUser(userToEdit: any) {

  this.editingUser = userToEdit;

  this.user = {
    name: userToEdit.name,
    email: userToEdit.email,
    role: userToEdit.role,
    status: userToEdit.status
  };

  this.showForm = true;
}
updateUser() {

  this.editingUser.name = this.user.name;
  this.editingUser.email = this.user.email;
  this.editingUser.role = this.user.role;
  this.editingUser.status = this.user.status;

 this.userService.updateUser(this.editingUser);

  this.users = this.userService.getUsers();
  this.editingUser = null;
  this.showForm = false;
}
get filteredUsers() {

  return this.users.filter(user => {

    const matchesSearch =
      user.name.toLowerCase().includes(this.searchText.toLowerCase());

    const matchesRole =
      this.selectedRole === 'All' ||
      user.role === this.selectedRole;

    const matchesStatus =
      this.selectedStatus === 'All' ||
      user.status === this.selectedStatus;

    return matchesSearch && matchesRole && matchesStatus;
  });

}

}


