import { Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { ClientComponent } from './clients/client/client.component';
import { ClientListComponent } from './clients/client-list/client-list.component';
import { ContactComponent } from './contact/contact.component';
import { FournisseurComponent } from './fournisseurs/fournisseur/fournisseur.component';
import { FournisseurListComponent } from './fournisseurs/fournisseur-list/fournisseur-list.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { ProduitComponent } from './produits/produit/produit.component';
import { ProduitListComponent } from './produits/produit-list/produit-list.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { StocksComponent } from './stocks/stocks.component';
import { VentesComponent } from './ventes/ventes.component';
<<<<<<< HEAD
import { ProduitFormComponent } from './produits/produit-form/produit-form.component';
import { ClientsPageComponent } from './clients/clients-page/clients-page.component'
import { FournisseursPageComponent } from './fournisseurs/fournisseurs-page/fournisseurs-page.component';
import { ProduitsPageComponent } from './produits/produits-page/produits-page.component';
import { LiveScanPageComponent } from './live-scan/live-scan-page.component';
=======
import { ProduitsPageComponent } from './produits/produits-page.component';
>>>>>>> parent of 8765c24 (adding side bar partout)

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'clients', component: ClientListComponent },
  { path: 'contact', component: ContactComponent },
<<<<<<< HEAD
  { path: 'fournisseurs', component: FournisseursPageComponent },
  { path: 'live-scan', component: LiveScanPageComponent },
=======
  { path: 'fournisseurs', component: FournisseurListComponent },
  { path: 'live-scan', component: LiveScanComponent },
>>>>>>> parent of 8765c24 (adding side bar partout)
  { path: 'login', component: LoginComponent },
  { path: 'produits', component: ProduitsPageComponent },
  { path : 'liste-produits', component: ProduitListComponent },
  { path : 'produit-form', component: ProduitComponent },
  { path: 'sign-up', component: SignUpComponent },
  { path: 'stocks', component: StocksComponent },
  { path: 'ventes', component: VentesComponent },
  { path: '**', component: NotFoundComponent } // Wildcard route for a 404 page
];