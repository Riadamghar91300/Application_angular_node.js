import { Component, EventEmitter, Input, Output } from '@angular/core';
import { fournisseurs } from '../../../models/fournisseurs';

@Component({
  selector: 'app-fournisseurs',
  standalone: true,
  imports: [],
  templateUrl: './fournisseurs.component.html',
  styleUrl: './fournisseurs.component.css'
})
export class FournisseursComponent {

  @Input()
  fournisseurs?: fournisseurs;

  constructor() { }


}
