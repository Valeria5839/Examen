import { Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PokeApi } from '../services/poke-api';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private router: Router) {}
  

  usuario=''
  contrasena=''
  input='text'
  login(){
    if (this.usuario && this.contrasena){
      this.router.navigate(['/pokemon']);
    } else {
      alert('Ingresa tu contraseña')
    }
  }
  
}
