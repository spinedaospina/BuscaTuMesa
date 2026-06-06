import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-tarjeta-invitado',
  imports: [],
  templateUrl: './tarjeta-invitado.html',
  styleUrl: './tarjeta-invitado.css',
})
export class TarjetaInvitado {
  nombre = input.required<string>();
  numero_mesa = input.required<number>();

  verCompaneros = output<number>();

  onVerCompaneros() {
    this.verCompaneros.emit(this.numero_mesa());
  }
}
