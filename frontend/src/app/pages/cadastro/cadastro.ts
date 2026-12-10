
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css'
})
export class Cadastro {

  dados = {
    nome: '',
    email: '',
    telefone: '',
    senha: '',
    confirmarSenha: ''
  };

  cadastroConcluido = false;
  senhaDivergente = false;

  criarConta(form: NgForm) {
    this.cadastroConcluido = false;
    this.senhaDivergente = false;

    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    if (this.dados.senha !== this.dados.confirmarSenha) {
      this.senhaDivergente = true;
      return;
    }

    this.cadastroConcluido = true;
  }
}
