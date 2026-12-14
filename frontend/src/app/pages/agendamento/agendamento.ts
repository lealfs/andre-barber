
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-agendamento',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './agendamento.html',
  styleUrl: './agendamento.css'
})
export class Agendamento {

  dados = {
    nome: '',
    telefone: '',
    servico: '',
    profissional: '',
    data: '',
    horario: ''
  };

  enviado = false;

  dataMinima: string;

  constructor() {
    const hoje = new Date();

    this.dataMinima = [
      hoje.getFullYear(),
      String(hoje.getMonth() + 1).padStart(2, '0'),
      String(hoje.getDate()).padStart(2, '0')
    ].join('-');
  }

  confirmarAgendamento(form: NgForm) {
    this.enviado = false;

    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.enviado = true;
  }
}
