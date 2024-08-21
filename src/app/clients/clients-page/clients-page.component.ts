import { Component } from '@angular/core';
import { SideBarComponent } from "../../side-bar/side-bar.component";
import { ClientsNavBarComponent } from "../clients-nav-bar/clients-nav-bar.component";
import { ClientsFormComponent } from "../clients-form/clients-form.component";
import { ClientsListComponent } from '../clients-list/clients-list.component';
import { CommonModule } from '@angular/common';


@Component({
    selector: 'app-clients-page',
    standalone: true,
    imports: [CommonModule, SideBarComponent, ClientsNavBarComponent,ClientsFormComponent,ClientsListComponent],
    templateUrl: './clients-page.component.html',
    styleUrl: './clients-page.component.css'
})
export class ClientsPageComponent {
    isFormVisible: boolean = true;

    showForm() {
        this.isFormVisible = true;
    }

    showList() {
        this.isFormVisible = false;
    }
}
