import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../environment";

@Injectable({
  providedIn: 'root',
})
export class EmpresasService {

  private http = inject(HttpClient);

  getAll() {
    return this.http.get(environment.apiUrl + '/empresas', {
      withCredentials: true
    });
  }

  create(data: any) {
    return this.http.post(environment.apiUrl + '/empresas', data, {
      withCredentials: true
    });
  }

  delete(id: number) {
    return this.http.delete(environment.apiUrl + '/empresas/' + id, {
      withCredentials: true
    });
  }
}