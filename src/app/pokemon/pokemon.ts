import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokeApi } from '../services/poke-api';

@Component({
  selector: 'app-pokemon',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pokemon.html',
  styleUrls: ['./pokemon.css'] 
})
export class PokemonComponent implements OnInit {

  listaPokemones: any[] = [];
  pokemonSeleccionado: any = null;

  constructor(private pokeApi: PokeApi) { }

  ngOnInit() {
    this.cargarPokemones();
  }

  cargarPokemones() {
    this.pokeApi.traerPokemones().subscribe((respuesta) => {
      this.listaPokemones = respuesta.results;
    });
  }

  mostrarPokemon(indice: number) {
    const urlPokemon = this.listaPokemones[indice].url;
    this.pokeApi.traerPokemonUrl(urlPokemon).subscribe((data) => {
      this.pokemonSeleccionado = data;
    });
  }
}

