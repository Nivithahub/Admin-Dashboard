import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-roles',
  imports: [CommonModule,FormsModule],
  templateUrl: './roles.html',
  styleUrl: './roles.css',
})
export class Roles {
   showForm = false;
  editingRole: any = null;

  role = {
    name: '',
    description: ''
  };

  roles = [
    {
      name: 'Admin',
      description: 'Full system access'
    },
    {
      name: 'Manager',
      description: 'Manage users and reports'
    },
    {
      name: 'User',
      description: 'Basic application access'
    }
  ];

  users: any[] = [];

  constructor() {

    const savedRoles = localStorage.getItem('roles');

    if (savedRoles) {
      this.roles = JSON.parse(savedRoles);
    } else {
      localStorage.setItem('roles', JSON.stringify(this.roles));
    }

    const savedUsers = localStorage.getItem('users');

    if (savedUsers) {
      this.users = JSON.parse(savedUsers);
    }
  }

  getUserCount(roleName: string) {

    return this.users.filter(
      user => user.role === roleName
    ).length;

  }

  openForm() {

    this.editingRole = null;

    this.role = {
      name: '',
      description: ''
    };

    this.showForm = true;
  }

  closeForm() {

    this.showForm = false;
    this.editingRole = null;

  }

  addRole() {

    this.roles.push({
      name: this.role.name,
      description: this.role.description
    });

    localStorage.setItem(
      'roles',
      JSON.stringify(this.roles)
    );

    this.closeForm();

  }

  editRole(roleToEdit: any) {

    this.editingRole = roleToEdit;

    this.role = {
      name: roleToEdit.name,
      description: roleToEdit.description
    };

    this.showForm = true;
  }

  updateRole() {

    this.editingRole.name = this.role.name;
    this.editingRole.description = this.role.description;

    localStorage.setItem(
      'roles',
      JSON.stringify(this.roles)
    );

    this.closeForm();

  }

  deleteRole(roleToDelete: any) {

    this.roles = this.roles.filter(
      role => role !== roleToDelete
    );

    localStorage.setItem(
      'roles',
      JSON.stringify(this.roles)
    );

  }

}