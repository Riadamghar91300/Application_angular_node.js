import { Component } from '@angular/core';
import { SideBarComponent } from "../../side-bar/side-bar.component";

@Component({
  selector: 'app-clients-page',
  standalone: true,
  imports: [SideBarComponent],
  templateUrl: './clients-page.component.html',
  styleUrl: './clients-page.component.css'
})
export class ClientsPageComponent {

}
