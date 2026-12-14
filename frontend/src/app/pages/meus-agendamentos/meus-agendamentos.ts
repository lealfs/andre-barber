
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-meus-agendamentos',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './meus-agendamentos.html',
  styleUrl: './meus-agendamentos.css'
})
export class MeusAgendamentos {

  agendamentos = [
    {
      id: 1,
      servico: 'Corte de cabelo',
      profissional: 'Andre',
      data: '15/12/2026',
      horario: '14:00',
      preco: 'R$ 35,00',
      status: 'CONFIRMADO'
    },
    {
      id: 2,
      servico: 'Combo completo',
      profissional: 'Andre',
      data: '20/12/2026',
      horario: '10:00',
      preco: 'R$ 60,00',
      status: 'PENDENTE'
    }
  ];

  cancelarAgendamento(id: number) {
    const confirmar = window.confirm(
      'Tem certeza que deseja cancelar este agendamento?'
    );

    if (confirmar) {
      this.agendamentos = this.agendamentos.filter(
        agendamento => agendamento.id !== id
      );
    }
  }
}
