import { Injectable } from '@angular/core';
import axios from 'axios';

export interface Invitado {
  id: string;
  nombre: string;
  numero_mesa: number;
}

@Injectable({
  providedIn: 'root',
})
export class InvitadosService {
  private readonly url = 'https://backendmatrimoniosebas-production.up.railway.app/invitados';

  async getInvitados(): Promise<Invitado[]> {
    const respuesta = await axios.get<Invitado[]>(this.url);
    return respuesta.data;
  }

  async createInvitado(nombre: string, numero_mesa: number): Promise<Invitado> {
    const respuesta = await axios.post<Invitado>(this.url, { nombre, numero_mesa });
    return respuesta.data;
  }
}
