import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-produit-nav-bar',
  standalone: true,
  imports: [],
  templateUrl: './produit-nav-bar.component.html',
  styleUrl: './produit-nav-bar.component.css'
})
export class ProduitNavBarComponent {

  @Output() showForm = new EventEmitter<void>();
  @Output() showList = new EventEmitter<void>();

  onShowForm() {
    this.showForm.emit();
  }

  onShowList() {
    this.showList.emit();
  }
}
