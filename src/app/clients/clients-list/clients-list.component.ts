import { Component } from '@angular/core';
import { ClientsService} from '../../services/clients.service';
import { Clients } from '../../../models/client';
import { ClientsComponent } from '../clients/clients.component';
import { CommonModule } from '@angular/common';
import { HomeComponent } from "../../home/home.component";

@Component({
  selector: 'app-clients-list',
  standalone: true,
  imports: [ClientsComponent,CommonModule,HomeComponent],
  templateUrl: './clients-list.component.html',
  styleUrl: './clients-list.component.css'
})
export class ClientsListComponent {


    listeclients: Clients[] = [];

  constructor( public clientsService: ClientsService ) { 
    this.clientsService.clients$.subscribe((clients: Clients[]) => {
      this.listeclients = clients;
    });
   }

  ngOnInit(): void {
  }

  clientsHasBeenSelected(hasBeenSelected: boolean) {
    console.log('event received from child:', hasBeenSelected);
  }

}



