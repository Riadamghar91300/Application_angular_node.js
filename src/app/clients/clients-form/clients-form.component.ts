import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { log } from 'node:console';

@Component({
  selector: 'app-produit-form',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './clients-form.component.html',
  styleUrl: './clients-form.component.css'
})
export class ProduitFormComponent {

  imagePreview: string | ArrayBuffer | null = null;

  constructor() { }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();

      reader.onload = () => {
        this.imagePreview = reader.result;
      };

      reader.readAsDataURL(file);
    }
  }
  

}
