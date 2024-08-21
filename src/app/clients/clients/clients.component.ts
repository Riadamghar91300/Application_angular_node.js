import { Component, Input } from '@angular/core';
import { Clients} from '../../../models/client';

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

  constructor() { }
}
