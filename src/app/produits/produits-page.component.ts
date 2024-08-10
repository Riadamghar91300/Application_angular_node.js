import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { HomeComponent } from "../home/home.component";

@Component({
  selector: 'app-produits-page',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, HomeComponent],
  templateUrl: './produits-page.component.html',
  styleUrl: './produits-page.component.css'
})
export class ProduitsPageComponent {

}
