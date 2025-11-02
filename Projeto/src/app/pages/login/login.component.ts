import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface DemoCredential {
  id: string;
  email: string;
  password: string;
  role: string;
  name: string;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  showPassword: boolean = false;
  error: string = '';

  demoCredentials: DemoCredential[] = [
    {
      id: "1",
      email: 'estudante@email.com',
      password: 'estudante123',
      role: 'Estudante',
      name: 'Rita Dias',
    },
    {
      id: "2",
      email: 'bibliotecario@email.com',
      password: 'bibliotecario123',
      role: 'Bibliotecário',
      name: 'Inês Nascimento',
    },
  ];

  constructor(private router: Router) {

    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn) {
      this.router.navigate(['/home']);
      return;
    }

  }

  /**
   * Alterna a visibilidade da palavra-passe.
   */
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  /**
   * Preenche os campos de email e palavra-passe com credenciais de demonstração.
   */
  useCredentials(credential: DemoCredential): void {
    this.email = credential.email;
    this.password = credential.password;
  }

  /**
   * Valida as credenciais e realiza o login do utilizador.
   */
  onSubmit(): void {
    this.error = '';

    const validCredential = this.demoCredentials.find(
      (cred) => cred.email === this.email && cred.password === this.password
    );

    if (validCredential) {
      // Login bem-sucedido
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userRole', validCredential.role);
      localStorage.setItem('userName', validCredential.name);
      localStorage.setItem('userId', validCredential.id);
      this.router.navigate(['/home']);
    } else {
      this.error = 'Email ou palavra-passe incorrectos';
    }
  }
}
