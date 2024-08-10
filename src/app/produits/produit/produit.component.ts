import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Produit } from '../../../models/produit';

@Component({
  selector: 'app-produit',
  standalone: true,
  imports: [],
  templateUrl: './produit.component.html',
  styleUrl: './produit.component.css'
})
export class ProduitComponent {

  @Input()
  produit?: Produit;

  constructor() { }


}
