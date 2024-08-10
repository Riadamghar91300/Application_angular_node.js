import { Component } from '@angular/core';
import { SideBarComponent } from "../side-bar/side-bar.component";

@Component({
  selector: 'app-live-scan',
  standalone: true,
  imports: [SideBarComponent],
  templateUrl: './live-scan.component.html',
  styleUrl: './live-scan.component.css'
})
export class LiveScanComponent {

}
