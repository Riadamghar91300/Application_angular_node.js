import { Component } from '@angular/core';
import { SideBarComponent } from "../../side-bar/side-bar.component";
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-live-scan',
  standalone: true,
  imports: [SideBarComponent, NgIf],
  templateUrl: './live-scan.component.html',
  styleUrls: ['./live-scan.component.css']
})
export class LiveScanComponent {
  showManualCodeModal = false;
  showNoCodeModal = false;
  showCancelScanModal = false;

  // Méthodes pour ouvrir ou fermer la modal Code Manuel
  openManualCodeModal() {
    this.showManualCodeModal = true;
  }

  closeManualCodeModal() {
    this.showManualCodeModal = false;
  }

  // Méthodes pour ouvrir ou fermer la modal Produit sans Code
  openNoCodeModal() {
    this.showNoCodeModal = true;
  }

  closeNoCodeModal() {
    this.showNoCodeModal = false;
  }

  // Méthodes pour ouvrir ou fermer la modal Annuler Scan
  openCancelScanModal() {
    this.showCancelScanModal = true;
  }

  closeCancelScanModal() {
    this.showCancelScanModal = false;
  }
}
