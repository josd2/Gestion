import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environment';

@Injectable({ providedIn: 'root' })
export class UsersService {
  http = inject(HttpClient);

  getAll() {
    return this.http.get(environment.apiUrl + '/users', {
      withCredentials: true
    });
  }

  create(data: any) {
    return this.http.post(environment.apiUrl + '/users/register', data);
  }

  delete(id: number) {
    return this.http.delete(environment.apiUrl + '/users/' + id, {
      withCredentials: true
    });
  }
}