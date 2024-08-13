import { Component } from '@angular/core';
import { SideBarComponent } from "../../side-bar/side-bar.component";
import { ProduitNavBarComponent } from "../produit-nav-bar/produit-nav-bar.component";
import { ProduitFormComponent } from "../produit-form/produit-form.component";
import { ProduitListComponent } from '../produit-list/produit-list.component';


@Component({
  selector: 'app-produits-page',
  standalone: true,
  imports: [SideBarComponent, ProduitNavBarComponent,ProduitFormComponent,ProduitListComponent],
  templateUrl: './produits-page.component.html',
  styleUrl: './produits-page.component.css'
})
export class ProduitsPageComponent {

}
