import { Component } from '@angular/core';
import { SideBarComponent } from "../side-bar/side-bar.component";
import { LiveScanComponent } from "./live-scan.component";
import { HeaderComponent } from "../header/header.component";

@Component({
  selector: 'app-live-scan-page',
  standalone: true,
  imports: [SideBarComponent, LiveScanComponent, HeaderComponent],
  templateUrl: './live-scan-page.component.html',
  styleUrl: './live-scan-page.component.css'
})
export class LiveScanPageComponent {

}
