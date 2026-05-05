import { Component, inject, signal } from "@angular/core";
import { AuthService } from "../../core/services/auth.service";
import { Router } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: 'login.component.html',
  imports: [FormsModule, CommonModule]
})
export class LoginComponent {

  login: string = '';
  pass: string = '';

  loading = signal(false);
  error = signal('');

  authService = inject(AuthService);
  router = inject(Router);

  setError(msg: string) {
    this.error.set(msg);
    this.loading.set(false);
  }

  onSubmit() {
    this.loading.set(true);
    this.error.set('');

    this.authService.login(this.login, this.pass)
      .subscribe({
        next: () => {

          // 🔥 verificamos cookie (auth/check)
          this.authService.checkAuth().subscribe(isAuth => {
            if (isAuth) {
              this.router.navigate(['/dashboard']);
            } else {
              this.setError('No autorizado');
            }
          });

        },
        error: () => {
          this.setError('Credenciales incorrectas');
        }
      });
  }
}