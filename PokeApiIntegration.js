async function changeContent() {
    const guysName = document.getElementById('name').value.toLowerCase().trim();

    if (!guysName) {
        alert("Please enter an existing Pokemon name!");
        return;
    }

    try {
        const pikachuData = await fetchPokemonData(guysName);
        const picture = pikachuData.sprites.front_default;

        if (picture) {
            document.getElementById("pokemonImage").src = picture;
            document.getElementById("pokemonImage").alt = guysName;
        } else {
            alert("Oops! No image found for that Pokemon!");
        }
    } catch (error) {
        console.log(error);
        alert("Pokemon not found. Please try again!");
    }
}

async function fetchPokemonData(pokemonName) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
    if (!response.ok) throw new Error("Pokemon not found");
    return await response.json();
}
