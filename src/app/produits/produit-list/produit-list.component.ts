import { Component } from '@angular/core';
import { ProduitService } from '../../services/produit.service';
import { Produit } from '../../../models/produit';
import { ProduitComponent } from '../produit/produit.component';
import { CommonModule } from '@angular/common';
import { HomeComponent } from "../../home/home.component";

@Component({
  selector: 'app-produit-list',
  standalone: true,
  imports: [
    ProduitComponent,
    CommonModule,
    HomeComponent
],
  templateUrl: './produit-list.component.html',
  styleUrl: './produit-list.component.css'
})
export class ProduitListComponent {

    listeProduit: Produit[] = [];

  constructor( public produitService: ProduitService ) { 
    this.produitService.produit$.subscribe(produits => {
      this.listeProduit = produits;
    });
   }

  ngOnInit(): void {
  }

  produitHasBeenSelected(hasBeenSelected: boolean) {
    console.log('event received from child:', hasBeenSelected);
  }

}