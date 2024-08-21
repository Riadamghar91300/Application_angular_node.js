import { Component } from '@angular/core';
import { SideBarComponent } from "../../side-bar/side-bar.component";
import { fournisseursNavBarComponent } from "../fournisseurs-navbar/fournisseurs-navbar.component";
import { FournisseursFormComponent } from "../fournisseurs-form/fournisseurs-form.component";
import { FournisseursListComponent } from '../fournisseurs-list/fournisseurs-list.component';
import { CommonModule } from '@angular/common';


@Component({
    selector: 'app-Fournisseurs-page',
    standalone: true,
    imports: [CommonModule, SideBarComponent, fournisseursNavBarComponent,FournisseursFormComponent,FournisseursListComponent],
    templateUrl: './Fournisseurs-page.component.html',
    styleUrl: './Fournisseurs-page.component.css'
})
export class FournisseursPageComponent {
    isFormVisible: boolean = true;

    showForm() {
        this.isFormVisible = true;
    }

    showList() {
        this.isFormVisible = false;
    }
}
