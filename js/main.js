const url = `https://pokeapi.co/api/v2/pokemon?limit=50&offset=0`;
const pokemonList = document.querySelector("#pokemon-list");

function convertToLi(pokemon) {
  return `
    <li class="pokemon-card ${pokemon.types[0].type.name}">
          <img
            class="pokemon-image"
            src="${pokemon.sprites.other.dream_world.front_default}"
            alt="${pokemon.name}"
          />
          <p class="pokemon-name">${pokemon.name}</p>
    </li>`;
}

async function getPokemonDetails(pokemon) {
  try {
    const response = await fetch(pokemon.url);
    const data = await response.json();

    const species = await fetch(data.species.url);
    const specie = await species.json();
    console.log(specie.generation.name);

    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
  }
}

async function getPokemonList() {
  try {
    const response = await fetch(url);
    const data = await response.json();
    document.getElementById("pokemon-counter").textContent = data.count;
    console.log(data);
    console.log(data.results);

    let pokemon = await Promise.all(data.results.map(getPokemonDetails));
    console.log(pokemon);
    pokemonList.innerHTML = pokemon.map(convertToLi).join("");
  } catch (error) {
    console.error(error);
  }
}

getPokemonList();
