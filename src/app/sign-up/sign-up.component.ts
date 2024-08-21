import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms'; // 

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css'
})

export class SignUpComponent {
  user = {
    nom: '',
    prenom: '',
    email: '',
    date_naissance: '',
    adresse: '',
    mot_de_passe: ''
}
constructor(private http: HttpClient) {}

onSubmit() {
  // Envoyer les données au backend
  this.http.post('http://localhost:5000/api/users', this.user)
    .subscribe(response => {
      console.log('User created', response);
    }, error => {
      console.error('Error creating user', error);
    });
}

}
