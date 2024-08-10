import { CommonModule } from '@angular/common';
import { AfterViewInit, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
<<<<<<< HEAD
import { SideBarComponent } from "../side-bar/side-bar.component";
import { HeaderComponent } from '../header/header.component';
=======
>>>>>>> parent of 8765c24 (adding side bar partout)

@Component({
  selector: 'app-home',
  standalone: true,
<<<<<<< HEAD
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, SideBarComponent, HeaderComponent],
=======
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
>>>>>>> parent of 8765c24 (adding side bar partout)
  templateUrl: './home.component.html',
  styleUrls: [
    './home.component.css'
    ]
})
export class HomeComponent implements AfterViewInit {

  constructor() { }

  ngAfterViewInit() {
    // Code JavaScript pour le bouton de basculement du sidebar
    const toggleBtn = document.getElementById('toggle-btn');
    const sidebar = document.getElementById('sidebar');

    toggleBtn?.addEventListener('click', () => {
      sidebar?.classList.toggle('expand');
    });
  }
}