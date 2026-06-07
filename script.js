"use strict";

console.log("Підключено JavaScript для Практичної роботи №5");

document.getElementById("loadPokemon").addEventListener("click", loadPokemonData);

async function loadPokemonData() {
    const container = document.getElementById("pokemonCardContainer");

    const query = prompt("Введіть ім'я або ID покемона (наприклад, metapod або 34):");

    if (!query) return;

    container.innerHTML = "<p>Завантаження...</p>";

    try {
        const formattedQuery = query.trim().toLowerCase();

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${formattedQuery}`);

        if (!response.ok) {
            container.innerHTML = `<div class="error-msg">Помилка: Покемона "${query}" не знайдено. Статус: ${response.status}</div>`;
            return;
        }

        const data = await response.json();

        renderPokemonCard(data);

    } catch (error) {
        console.error("Помилка під час отримання даних:", error);
        container.innerHTML = `<div class="error-msg">Помилка: ${error.message}</div>`;
    }
}

function renderPokemonCard(pokemon) {
    const container = document.getElementById("pokemonCardContainer");

    const stats = pokemon?.stats || [];

    const hp = stats.find(s => s?.stat?.name === 'hp')?.base_stat || 0;
    const attack = stats.find(s => s?.stat?.name === 'attack')?.base_stat || 0;
    const defense = stats.find(s => s?.stat?.name === 'defense')?.base_stat || 0;
    const speed = stats.find(s => s?.stat?.name === 'speed')?.base_stat || 0;

    const typesHTML = (pokemon?.types || [])
        .map(t => `<span class="type-badge">${t?.type?.name}</span>`)
        .join('');

    const officialArtwork = pokemon?.sprites?.other?.['official-artwork']?.front_default;
    const defaultSprite = pokemon?.sprites?.front_default;
    const imageUrl = officialArtwork || defaultSprite || '';

    container.innerHTML = `
<div class="pokemon-card">
    <div class="card-header">
        <span class="hp-badge">HP ${hp}</span>
    </div>
    <img class="pokemon-img" src="${imageUrl}" alt="${pokemon?.name || 'Pokemon'}">
    <div class="pokemon-name">${pokemon?.name || 'Unknown'}</div>

    <div class="types-container">
        ${typesHTML}
    </div>

    <div class="stats-container">
        <div class="stat-item">
            <span class="stat-value">${attack}</span>
            <span class="stat-label">Attack</span>
        </div>
        <div class="stat-item">
            <span class="stat-value">${defense}</span>
            <span class="stat-label">Defense</span>
        </div>
        <div class="stat-item">
            <span class="stat-value">${speed}</span>
            <span class="stat-label">Speed</span>
        </div>
    </div>
</div>
`;
}