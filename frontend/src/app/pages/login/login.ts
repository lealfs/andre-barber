
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  dados = {
    email: '',
    senha: ''
  };

  erroLogin = false;
  loginConcluido = false;

  entrar(form: NgForm) {
    this.erroLogin = false;
    this.loginConcluido = false;

    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.loginConcluido = true;
  }
}
