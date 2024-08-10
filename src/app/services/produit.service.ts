import { Injectable } from '@angular/core';
import { Produit } from '../../models/produit';
import { PRODUITS_MOCKED } from '../../mocks/produit.mock';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {

  private listeProduits:Produit [] = PRODUITS_MOCKED;

  public produit$: BehaviorSubject<Produit[]> = new BehaviorSubject(this.listeProduits);

  constructor() { }
}
