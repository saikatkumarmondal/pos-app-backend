import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  private users = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'ADMIN' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'ENGINEER' },
    {
      id: 3,
      name: 'Charlie Davis',
      email: 'charlie@example.com',
      role: 'INTERN',
    },
    { id: 4, name: 'Dana White', email: 'dana@example.com', role: 'INTERN' },
    { id: 5, name: 'Erik Brown', email: 'erik@example.com', role: 'ENGINEER' },
  ];
  findAll(role?: 'INTERN' | 'ADMIN' | 'ENGINEER') {
    if (role) {
      return this.users.filter((user) => user.role === role);
    }
    return this.users;
  }
  findOne(id: number) {
    return this.users.find((user) => user.id === id);
  }
  create(user: {
    name: string;
    email: string;
    role: 'INTERN' | 'ADMIN' | 'ENGINEER';
  }) {
    const userHeightId = [...this.users];
    const newUser = {
      id: this.users.length + 1,
      ...user,
    };
    userHeightId.push(newUser);
    this.users = userHeightId;
    return newUser;
  }

  update(
    id: number,
    updatedUser: {
      name: string;
      email: string;
      role?: 'INTERN' | 'ADMIN' | 'ENGINEER';
    },
  ) {
    this.users = this.users.map((user) => {
      if (user.id === id) {
        return { ...user, ...updatedUser };
      }
      return user; // 👈 important
    });
  }

  delete(id: number) {
    const removedUser = this.findOne(id);
    this.users = this.users.filter((user) => user.id !== id);
    return removedUser;
  }
}
