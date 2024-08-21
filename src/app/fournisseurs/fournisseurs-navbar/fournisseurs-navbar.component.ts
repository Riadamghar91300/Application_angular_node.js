import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-fournisseurs-nav-bar',
  standalone: true,
  imports: [],
  templateUrl: './fournisseurs-navbar.component.html',
  styleUrl: './fournisseurs-navbar.component.css'
})
export class fournisseursNavBarComponent {

  @Output() showForm = new EventEmitter<void>();
  @Output() showList = new EventEmitter<void>();

  onShowForm() {
    this.showForm.emit();
  }

  onShowList() {
    this.showList.emit();
  }
}
