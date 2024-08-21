import { Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { HomeComponent } from './home/home.component';
import { LiveScanComponent } from './live-scan/live-scan/live-scan.component';
import { LoginComponent } from './login/login.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { ProduitListComponent } from './produits/produit-list/produit-list.component';
import { SignUpComponent } from './sign-up/sign-up.component';


import { StocksComponent } from './stocks/stocks.component';
import { VentesComponent } from './ventes/ventes.component';
import { ProduitFormComponent } from './produits/produit-form/produit-form.component';
import { ClientsFormComponent } from './clients/clients-form/clients-form.component'
import { ClientsPageComponent } from './clients/clients-page/clients-page.component'
import { ClientsListComponent } from './clients/clients-list/clients-list.component';
import { FournisseursPageComponent } from './fournisseurs/fournisseurs-page/fournisseurs-page.component';
import { FournisseursFormComponent } from './fournisseurs/fournisseurs-form/fournisseurs-form.component'; 
import { FournisseursListComponent } from './fournisseurs/fournisseurs-list/fournisseurs-list.component';
import { ProduitsPageComponent } from './produits/produits-page/produits-page.component';


export const routes: Routes = [
  { path: 'sign-up', component: SignUpComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'clients', component: ClientsPageComponent },
  { path: 'clients-form', component: ClientsFormComponent },
  { path: 'liste-clients', component: ClientsListComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'fournisseurs', component: FournisseursPageComponent },
  { path: 'live-scan', component: LiveScanComponent },
  { path: 'produits', component: ProduitsPageComponent },
  { path: 'liste-produits', component: ProduitListComponent },
  { path: 'produit-form', component: ProduitFormComponent },
  { path: 'fournisseurs-form', component: FournisseursFormComponent },
  { path: 'fournisseurs-list', component: FournisseursListComponent },
  { path: 'stocks', component: StocksComponent },
  { path: 'ventes', component: VentesComponent },
  { path: '**', component: NotFoundComponent }
];