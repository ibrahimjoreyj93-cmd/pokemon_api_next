import "./pokemon.css";

const API_URL = "https://pokeapi.co/api/v2/pokemon?limit=100&offset=0";

async function chargerPokemons() {
  const reponse = await fetch(API_URL, { next: { revalidate: 3600 } });
  if (!reponse.ok) throw new Error("Erreur lors du chargement");
  const donnees = await reponse.json();

  const details = await Promise.all(
    donnees.results.map((p) =>
      fetch(p.url, { next: { revalidate: 3600 } }).then((r) => r.json())
    )
  );

  return details.map((d) => ({
    id: d.id,
    name: d.name,
    image: d.sprites.front_default,
    level: d.base_experience,
  }));
}

export default async function Home() {
  const pokemons = await chargerPokemons();

  return (
    <div className="App">
      <h1>Voici la liste des 100 premiers Pokémon</h1>

      <div className="pokemon-container">
        {pokemons.map((pokemon) => (
          <div className="pokemon-card" key={pokemon.id}>
            <img src={pokemon.image} alt={pokemon.name} />
            <h3>{pokemon.name}</h3>
            <p>ID : {pokemon.id}</p>
            <p>Niveau : {pokemon.level}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
