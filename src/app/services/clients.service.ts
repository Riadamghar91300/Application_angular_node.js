import { Injectable } from '@angular/core';
import { Clients } from '../../models/client';
import { CLIENTS_MOCKED } from '../../mocks/client.mock';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClientsService {

  private listeClients:Clients [] = CLIENTS_MOCKED;

  public produit$: BehaviorSubject<Clients[]> = new BehaviorSubject(this.listeClients);
  clients$: any;

  constructor() { }
}
