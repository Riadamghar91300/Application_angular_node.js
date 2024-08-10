import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { SidebarService } from '../services/sidebar.service';

@Component({
  selector: 'app-side-bar',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './side-bar.component.html',
  styleUrl: './side-bar.component.css'
})
export class SideBarComponent {
  
  isExpanded = false;

  constructor(private sidebarService: SidebarService) {}
  toggleSidebar() {
    this.isExpanded = !this.isExpanded;
    this.sidebarService.toggleExpand();
  }
    
}
