import { Component } from '@angular/core';
import { ClientsService } from '../../services/clients.service';
import { Clients } from '../../../models/client';
import { ClientsComponent } from '../clients/clients.component';
import { CommonModule } from '@angular/common';
import { HomeComponent } from "../../home/home.component";


@Component({
  selector: 'app-produit-list',
  standalone: true,
  imports: [ClientsComponent,CommonModule,HomeComponent],
  templateUrl: './clients-list.component.html',
  styleUrl: './clients-list.component.css'
})
export class ProduitListComponent {

    listeclients: Clients[] = [];

  constructor( public clientsService: ClientsService ) { 
    this.clientsServiceService.produit$.subscribe(clients => {
      this.listeclients = clients;
    });
   }

  ngOnInit(): void {
  }

  produitHasBeenSelected(hasBeenSelected: boolean) {
    console.log('event received from child:', hasBeenSelected);
  }

}


