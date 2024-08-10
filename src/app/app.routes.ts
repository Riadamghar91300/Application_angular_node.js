import { Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { ClientComponent } from './clients/client/client.component';
import { ClientListComponent } from './clients/client-list/client-list.component';
import { ContactComponent } from './contact/contact.component';
import { FournisseurComponent } from './fournisseurs/fournisseur/fournisseur.component';
import { FournisseurListComponent } from './fournisseurs/fournisseur-list/fournisseur-list.component';
import { HomeComponent } from './home/home.component';
import { LiveScanComponent } from './live-scan/live-scan.component';
import { LoginComponent } from './login/login.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { ProduitComponent } from './produits/produit/produit.component';
import { ProduitListComponent } from './produits/produit-list/produit-list.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { StocksComponent } from './stocks/stocks.component';
import { VentesComponent } from './ventes/ventes.component';
import { ProduitsPageComponent } from './produits/produits-page.component';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'clients', component: ClientListComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'fournisseurs', component: FournisseurListComponent },
  { path: 'live-scan', component: LiveScanComponent },
  { path: 'login', component: LoginComponent },
  { path: 'produits', component: ProduitsPageComponent },
  { path : 'liste-produits', component: ProduitListComponent },
  { path : 'produit-form', component: ProduitComponent },
  { path: 'sign-up', component: SignUpComponent },
  { path: 'stocks', component: StocksComponent },
  { path: 'ventes', component: VentesComponent },
  { path: '**', component: NotFoundComponent } // Wildcard route for a 404 page
];