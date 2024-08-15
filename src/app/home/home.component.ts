import { CommonModule } from '@angular/common';
import { AfterViewInit, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SideBarComponent } from "../side-bar/side-bar.component";
import { AboutComponent } from "../about/about.component";
import { LiveScanComponent } from "../live-scan/live-scan/live-scan.component";
import { ClientsComponent} from '../clients/clients/clients.component';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, SideBarComponent, AboutComponent, LiveScanComponent,ClientsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {

  constructor() { }

}
