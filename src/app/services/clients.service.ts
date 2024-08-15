import { Injectable } from '@angular/core';
import { Clients } from '../../models/client';
import { PRODUITS_MOCKED } from '../../mocks/client.mock';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {

  private listeProduits:Clients [] = PRODUITS_MOCKED;

  public produit$: BehaviorSubject<Clients[]> = new BehaviorSubject(this.listeClient);

  constructor() { }
}
