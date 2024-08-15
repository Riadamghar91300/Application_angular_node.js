import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-produit-nav-bar',
  standalone: true,
  imports: [],
  templateUrl: './clients-nav-bar.component.html',
  styleUrl: './clients-nav-bar.component.css'
})
export class ClientsNavBarComponent {

  @Output() showForm = new EventEmitter<void>();
  @Output() showList = new EventEmitter<void>();

  onShowForm() {
    this.showForm.emit();
  }

  onShowList() {
    this.showList.emit();
  }
}
