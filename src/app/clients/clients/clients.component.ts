import { Component } from '@angular/core';
import { Clients} from '../../../models/produit';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.css'
})
export class ClientsComponent {
  @Input()
  client?: Clients;
}
