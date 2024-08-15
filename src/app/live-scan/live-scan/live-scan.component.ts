import { Component } from '@angular/core';
import { SideBarComponent } from "../../side-bar/side-bar.component";
import { NgIf } from '@angular/common';  // Importez NgIf directement



@Component({
  selector: 'app-live-scan',
  standalone: true,
  imports: [SideBarComponent,NgIf],
  templateUrl: './live-scan.component.html',
  styleUrls: ['./live-scan.component.css']
})
export class LiveScanComponent {
  showManualCodeModal = false;

  // Méthodes pour ouvrir ou fermer la modal
  openManualCodeModal() {
    this.showManualCodeModal = true;
  }

  closeManualCodeModal() {
    this.showManualCodeModal = false;
  }
}