import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environment';

@Injectable({ providedIn: 'root' })
export class PagosService {
  http = inject(HttpClient);

  getAll() {
    return this.http.get(environment.apiUrl + '/pagos', {
      withCredentials: true
    });
  }

  create(data: any) {
    return this.http.post(environment.apiUrl + '/pagos', data, {
      withCredentials: true
    });
  }
}