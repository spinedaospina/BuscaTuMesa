import { Component, signal, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TarjetaInvitado } from '../../components/tarjeta-invitado/tarjeta-invitado';
import { InvitadosService, Invitado } from '../../services/invitados';

@Component({
  selector: 'app-invitados',
  imports: [TarjetaInvitado, FormsModule],
  templateUrl: './invitados.html',
  styleUrl: './invitados.css',
})
export class Invitados implements OnInit {
  private invitadosService = inject(InvitadosService);

  filtro = signal('');
  mesaSeleccionada: number | null = null;
  invitados = signal<Invitado[]>([]);

  modalAgregarAbierto = false;
  nuevoNombre = '';
  nuevaMesa: number | null = null;

  async ngOnInit() {
    const data = await this.invitadosService.getInvitados();
    this.invitados.set(data);
  }

  get invitadosFiltrados(): Invitado[] {
    const normalizar = (texto: string) =>
      texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

    return this.invitados().filter(i =>
      normalizar(i.nombre).includes(normalizar(this.filtro()))
    );
  }

  async agregarInvitado() {
    if (!this.nuevoNombre || !this.nuevaMesa) return;
    await this.invitadosService.createInvitado(this.nuevoNombre, this.nuevaMesa);
    this.invitados.set(await this.invitadosService.getInvitados());
    this.nuevoNombre = '';
    this.nuevaMesa = null;
    this.modalAgregarAbierto = false;
  }

  abrirModal(mesa: number) {
    this.mesaSeleccionada = mesa;
  }

  cerrarModal() {
    this.mesaSeleccionada = null;
  }

  get companerosDeMesa(): Invitado[] {
    return this.invitados().filter(i => i.numero_mesa === this.mesaSeleccionada);
  }
}
