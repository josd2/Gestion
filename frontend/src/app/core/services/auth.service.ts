import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../environment";

@Injectable({ providedIn: 'root' })
export class AuthService {

  private http = inject(HttpClient);

  login(login: string, pass: string) {
    return this.http.post(
      environment.apiUrl + '/auth/login',
      { login, pass },
      {
        withCredentials: true 
      }
    );
  }

  checkAuth() {
    return this.http.get<boolean>(
      environment.apiUrl + '/auth/check',
      { withCredentials: true }
    );
  }

  logout() {
    return this.http.post(
      environment.apiUrl + '/auth/logout',
      {},
      { withCredentials: true }
    );
  }
}