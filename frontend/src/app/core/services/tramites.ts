import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environment';

@Injectable({ providedIn: 'root' })
export class TramitesService {
  http = inject(HttpClient);

  getAll() {
    return this.http.get(environment.apiUrl + '/tramites', {
      withCredentials: true
    });
  }

  create(data: any) {
    return this.http.post(environment.apiUrl + '/tramites', data, {
      withCredentials: true
    });
  }

  update(id: number, data: any) {
    return this.http.put(environment.apiUrl + '/tramites/' + id, data, {
      withCredentials: true
    });
  }

  delete(id: number) {
    return this.http.delete(environment.apiUrl + '/tramites/' + id, {
      withCredentials: true
    });
  }
}