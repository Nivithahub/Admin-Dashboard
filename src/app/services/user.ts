import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class User {
  constructor() { }

  getUsers() {
    const savedUsers = localStorage.getItem('users');

    if (savedUsers) {
      return JSON.parse(savedUsers);
    }

    return [];
  }

  saveUsers(users: any[]) {
    localStorage.setItem('users', JSON.stringify(users));
  }

  addUser(user: any) {
    const users = this.getUsers();

    users.push(user);

    this.saveUsers(users);
  }

  deleteUser(userToDelete: any) {
    const users = this.getUsers();

    const updatedUsers = users.filter(
      (user: any) => user !== userToDelete
    );

    this.saveUsers(updatedUsers);
  }
  updateUser(userToUpdate: any) {
  const users = this.getUsers();

  const index = users.findIndex(
    (user: any) => user.email === userToUpdate.email
  );

  if (index !== -1) {
    users[index] = userToUpdate;
    this.saveUsers(users);
  }
}
}

