import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { log } from 'node:console';

@Component({
  selector: 'app-fournisseurs-form',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fournisseurs-form.component.html',
  styleUrl: './fournisseurs-form.component.css'
})
export class FournisseursFormComponent {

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
