import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
<<<<<<< HEAD:src/app/side-bar/side-bar.component.ts
import { SidebarService } from '../services/sidebar.service';
=======
import { HomeComponent } from "../home/home.component";
>>>>>>> parent of 8765c24 (adding side bar partout):src/app/produits/produits-page.component.ts

@Component({
  selector: 'app-produits-page',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, HomeComponent],
  templateUrl: './produits-page.component.html',
  styleUrl: './produits-page.component.css'
})
<<<<<<< HEAD:src/app/side-bar/side-bar.component.ts
export class SideBarComponent {
  
  isExpanded = false;

  constructor(private sidebarService: SidebarService) {}
  toggleSidebar() {
    this.isExpanded = !this.isExpanded;
    this.sidebarService.toggleExpand();
  }
    
=======
export class ProduitsPageComponent {

>>>>>>> parent of 8765c24 (adding side bar partout):src/app/produits/produits-page.component.ts
}
