"use client";

import { useState } from "react";

export default function ListePokemons({ pokemons }) {
  const [recherche, setRecherche] = useState("");

  const resultats = pokemons.filter((p) =>
    p.name.toLowerCase().includes(recherche.toLowerCase().trim())
  );

  return (
    <>
      <input
        type="text"
        className="search-bar"
        placeholder="Rechercher un Pokémon..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      <div className="pokemon-container">
        {resultats.map((pokemon) => (
          <div className="pokemon-card" key={pokemon.id}>
            <img src={pokemon.image} alt={pokemon.name} />
            <h3>{pokemon.name}</h3>
            <p>ID : {pokemon.id}</p>
            <p>Niveau : {pokemon.level}</p>
          </div>
        ))}
      </div>

      {resultats.length === 0 && <p>Aucun Pokémon trouvé.</p>}
    </>
  );
}