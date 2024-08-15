import { Component } from '@angular/core';
import { SideBarComponent } from "../../side-bar/side-bar.component";
import { LiveScanComponent } from "../live-scan/live-scan.component";



@Component({
  selector: 'app-live-scan-page',
  standalone: true,
  imports: [SideBarComponent, LiveScanComponent],
  templateUrl: './live-scan-page.component.html',
  styleUrl: './live-scan-page.component.css'
})
export class LiveScanPageComponent {

}
