import { Component } from '@angular/core';
import { SideBarComponent } from "../../side-bar/side-bar.component";

@Component({
  selector: 'app-fournisseurs-page',
  standalone: true,
  imports: [SideBarComponent],
  templateUrl: './fournisseurs-page.component.html',
  styleUrl: './fournisseurs-page.component.css'
})
export class FournisseursPageComponent {

}
