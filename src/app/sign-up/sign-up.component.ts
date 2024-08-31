import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router'; // Importer le Router

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent {
  user = {
    nom: '',
    prenom: '',
    email: '',
    date_naissance: '',
    adresse: '',
    mot_de_passe: '',
    confirmer_mot_de_passe: '' // Champ de confirmation du mot de passe
  };

  errorMessage: string | null = null;
  successMessage: string | null = null;
  passwordMismatchError: boolean = false; // Indicateur d'erreur pour la correspondance des mots de passe

  constructor(private http: HttpClient, private router: Router) {} // Injecter le Router

  // Validation de la correspondance des mots de passe
  validatePasswordsMatch(): boolean {
    if (this.user.mot_de_passe !== this.user.confirmer_mot_de_passe) {
      this.passwordMismatchError = true;
      return false;
    }
    this.passwordMismatchError = false;
    return true;
  }

  onSubmit() {
    this.errorMessage = null;
    this.successMessage = null;

    // Vérifier si les mots de passe correspondent
    if (!this.validatePasswordsMatch()) {
      this.errorMessage = 'Les mots de passe ne correspondent pas.';
      return;
    }

    // Vérifier si tous les champs sont remplis
    if (!this.user.nom || !this.user.prenom || !this.user.email || !this.user.date_naissance || !this.user.adresse || !this.user.mot_de_passe) {
      this.errorMessage = 'Tous les champs sont obligatoires';
      return;
    }

    // Appel à l'API pour créer un nouvel utilisateur
    this.http.post('http://localhost:5000/api/signup/users', this.user)

      .subscribe(
        response => {
          console.log('User created', response);
          this.successMessage = 'Compte créé avec succès , vous allez étre redirigé vers la page de connexion!';
          // Réinitialisation des champs du formulaire
          this.user = {
            nom: '',
            prenom: '',
            email: '',
            date_naissance: '',
            adresse: '',
            mot_de_passe: '',
            confirmer_mot_de_passe: ''
          };
          // Réinitialiser les messages d'erreur
          this.errorMessage = null;
          this.passwordMismatchError = false;

          // Retarder la redirection pour permettre à l'utilisateur de voir le message de succès
          setTimeout(() => {
            this.router.navigate(['/login']); // Redirection vers la page de login après un délai
          }, 5000); // Délai de 5 secondes
        },
        error => {
          console.error('Error creating user:', error);
          this.errorMessage = 'L\'email ou le mot de passe existent déjà, veuillez en choisir d\'autres.';
        }
      );
  }
}
