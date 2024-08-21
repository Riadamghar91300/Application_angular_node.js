import { Component } from '@angular/core';
import { FournisseursService} from '../../services/fournisseurs.service';
import { fournisseurs } from '../../../models/fournisseurs';
import { FournisseursComponent } from '../fournisseurs/fournisseurs.component';
import { CommonModule } from '@angular/common';
import { HomeComponent } from "../../home/home.component";

@Component({
  selector: 'app-fournisseurs-list',
  standalone: true,
  imports: [FournisseursComponent,CommonModule,HomeComponent],
  templateUrl: './fournisseurs-list.component.html',
  styleUrl: './fournisseurs-list.component.css'
})
export class FournisseursListComponent {


    listefournisseurs: fournisseurs[] = [];

  constructor( public fournisseursService: FournisseursService ) { 
    this.fournisseursService.fournisseurs$.subscribe((fournisseurs: fournisseurs[]) => {
      this.listefournisseurs = fournisseurs;
    });
   }

  ngOnInit(): void {
  }

  fournisseursHasBeenSelected(hasBeenSelected: boolean) {
    console.log('event received from child:', hasBeenSelected);
  }

}



