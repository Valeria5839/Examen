import { Routes } from '@angular/router';
import { Login } from './login/login';
import { PokemonComponent } from './pokemon/pokemon';


export const routes: Routes = [
    {path: 'login', component: Login},
    {path: 'pokemon', component: PokemonComponent}
];

