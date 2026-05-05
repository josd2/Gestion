import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsersService } from '../../core/services/users';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.html'
})
export class Users implements OnInit {
  service = inject(UsersService);

  users = signal<any[]>([]);

  nombre = '';
  login = '';
  pass = '';
  role = 'user';

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe((res: any) => {
      this.users.set(res);
    });
  }

  create() {
    this.service.create({
      nombre: this.nombre,
      login: this.login,
      pass: this.pass,
      role: this.role
    }).subscribe(() => this.load());
  }

  delete(id: number) {
    this.service.delete(id).subscribe(() => this.load());
  }
}