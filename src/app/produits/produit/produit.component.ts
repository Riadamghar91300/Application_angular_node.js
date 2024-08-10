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

  @Output()
  produitHasBeenSelected: EventEmitter<boolean> = new EventEmitter<boolean>();

  constructor() { }

  ngOnInit(): void {
  }

  selectProduit() {
    console.log('ProduitComponent.selectProduit()');
  }

}



// import { Component, Input } from '@angular/core';
// import { OnInit } from '@angular/core';
// import { Produit } from '../../../models/produit';
// import { Output } from '@angular/core';
// import { EventEmitter } from '@angular/core';
// @Component({
//   selector: 'app-produit',
//   // standalone: true,
//   // imports: [],
//   templateUrl: './produit.component.html',
//   styleUrl: './produit.component.scss'
// })
// export class ProduitComponent implements OnInit {


//   @Input()
//   produit?: Produit;

//   @Output()
//   produitHasBeenSelected: EventEmitter<boolean> = new EventEmitter<boolean>();

//   constructor() { }

//   ngOnInit(): void {
//   }

//   selectProduit() {
//     this.produitHasBeenSelected.emit(true);
//   }

// }
