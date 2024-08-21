import { Injectable } from '@angular/core';
import { fournisseurs } from '../../models/fournisseurs';
import { FOURNISSEURS_MOCKED } from '../../mocks/fournisseurs.mock';
import { BehaviorSubject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class FournisseursService {

  private listeFournisseurs:fournisseurs [] = FOURNISSEURS_MOCKED;

  public fournisseurs$: BehaviorSubject<fournisseurs[]> = new BehaviorSubject(this.listeFournisseurs);

  constructor() { }
}
