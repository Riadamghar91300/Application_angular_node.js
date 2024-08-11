import { Component } from '@angular/core';
import { SideBarComponent } from "../../side-bar/side-bar.component";
import { ProduitNavBarComponent } from "../produit-nav-bar/produit-nav-bar.component";

@Component({
  selector: 'app-produits-page',
  standalone: true,
  imports: [SideBarComponent, ProduitNavBarComponent],
  templateUrl: './produits-page.component.html',
  styleUrl: './produits-page.component.css'
})
export class ProduitsPageComponent {

}
