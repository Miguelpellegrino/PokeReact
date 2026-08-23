/**
 * ============================================================================
 * SERVICIO DE API: PokéAPI (https://pokeapi.co/api/v2/)
 * ============================================================================
 * 
 * En React, es una buena práctica desacoplar la lógica de fetching del
 * renderizado de los componentes. Este archivo centraliza todas las llamadas HTTP.
 */

const BASE_URL = 'https://pokeapi.co/api/v2';

// Caché en memoria para evitar peticiones repetidas a los mismos Pokémon
const cache = new Map();

/**
 * Obtiene la lista paginada básica de Pokémon y luego solicita los detalles
 * individuales de cada uno en paralelo usando Promise.all.
 * 
 * @param {number} limit - Cantidad de Pokémon por página (ej: 20)
 * @param {number} offset - Desplazamiento inicial (ej: 0, 20, 40...)
 * @param {AbortSignal} [signal] - Señal para cancelar la petición si el componente se desmonta
 */
export async function getPokemonList(limit = 20, offset = 0, signal) {
  const url = `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`;
  
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Error al obtener lista de Pokémon: ${response.statusText}`);
  }
  
  const data = await response.json();

  // Obtenemos los detalles de cada Pokémon de la lista en paralelo
  const detailedPokemon = await Promise.all(
    data.results.map(async (item) => {
      return await getPokemonByNameOrId(item.name, signal);
    })
  );

  return {
    total: data.count,
    next: data.next,
    previous: data.previous,
    results: detailedPokemon
  };
}

/**
 * Obtiene la información detallada de un Pokémon por su nombre o ID.
 * Utiliza caché en memoria para no repetir la llamada si ya fue consultado.
 * 
 * @param {string|number} nameOrId 
 * @param {AbortSignal} [signal]
 */
export async function getPokemonByNameOrId(nameOrId, signal) {
  const key = String(nameOrId).toLowerCase().trim();
  if (cache.has(key)) {
    return cache.get(key);
  }

  const url = `${BASE_URL}/pokemon/${key}`;
  const response = await fetch(url, { signal });
  
  if (!response.ok) {
    throw new Error(`No se encontró el Pokémon "${nameOrId}"`);
  }

  const rawData = await response.json();

  // Transformamos los datos a una estructura limpia y amigable para React
  const formattedData = {
    id: rawData.id,
    name: rawData.name,
    height: rawData.height / 10, // Convertir a metros
    weight: rawData.weight / 10, // Convertir a kg
    baseExperience: rawData.base_experience,
    types: rawData.types.map((t) => t.type.name),
    abilities: rawData.abilities.map((a) => ({
      name: a.ability.name,
      isHidden: a.is_hidden
    })),
    stats: rawData.stats.map((s) => ({
      name: s.stat.name,
      value: s.base_stat
    })),
    sprites: {
      officialArtwork: rawData.sprites?.other?.['official-artwork']?.front_default 
        || rawData.sprites?.front_default,
      officialShiny: rawData.sprites?.other?.['official-artwork']?.front_shiny 
        || rawData.sprites?.front_shiny,
      frontDefault: rawData.sprites?.front_default,
      frontShiny: rawData.sprites?.front_shiny,
      animated: rawData.sprites?.other?.showdown?.front_default 
        || rawData.sprites?.front_default
    },
    cries: rawData.cries?.latest || null
  };

  cache.set(key, formattedData);
  cache.set(String(formattedData.id), formattedData);
  return formattedData;
}

/**
 * Obtiene la lista completa de todos los tipos de Pokémon disponibles en la API.
 */
export async function getPokemonTypes() {
  const cacheKey = 'pokemon_types_list';
  if (cache.has(cacheKey)) return cache.get(cacheKey);

  const res = await fetch(`${BASE_URL}/type`);
  if (!res.ok) throw new Error('Error al cargar tipos de Pokémon');
  
  const data = await res.json();
  // Filtramos tipos especiales que no tienen pokémon estándar como 'unknown', 'shadow'
  const validTypes = data.results
    .map(t => t.name)
    .filter(t => !['unknown', 'shadow', 'stellar'].includes(t));

  cache.set(cacheKey, validTypes);
  return validTypes;
}

/**
 * Obtiene todos los Pokémon pertenecientes a un tipo específico.
 * 
 * @param {string} typeName 
 * @param {AbortSignal} [signal]
 */
export async function getPokemonByType(typeName, signal) {
  const url = `${BASE_URL}/type/${typeName.toLowerCase()}`;
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Error al obtener Pokémon del tipo ${typeName}`);
  }

  const data = await response.json();
  // Obtenemos los primeros 40 del tipo para mantener buen rendimiento
  const pokemonList = data.pokemon.slice(0, 40);

  const detailed = await Promise.all(
    pokemonList.map(async (p) => {
      try {
        return await getPokemonByNameOrId(p.pokemon.name, signal);
      } catch {
        return null;
      }
    })
  );

  return detailed.filter(Boolean);
}

/**
 * Recorre recursivamente el árbol de evolución de la PokéAPI para obtener una lista plana de evoluciones.
 */
function parseEvolutionChain(chainNode, result = []) {
  if (!chainNode || !chainNode.species) return result;

  const speciesUrl = chainNode.species.url || '';
  const match = speciesUrl.match(/\/pokemon-species\/(\d+)\//);
  const id = match ? parseInt(match[1], 10) : null;

  const evoDetails = chainNode.evolution_details?.[0] || null;
  const minLevel = evoDetails?.min_level || null;
  const item = evoDetails?.item?.name?.replace('-', ' ') || null;
  const trigger = evoDetails?.trigger?.name || null;

  result.push({
    name: chainNode.species.name,
    id: id,
    sprite: id ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png` : null,
    artwork: id ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png` : null,
    minLevel,
    item,
    trigger
  });

  if (chainNode.evolves_to && chainNode.evolves_to.length > 0) {
    chainNode.evolves_to.forEach((child) => {
      parseEvolutionChain(child, result);
    });
  }

  return result;
}

/**
 * Obtiene la cadena evolutiva desde su URL específica
 */
export async function getEvolutionChain(evolutionChainUrl, signal) {
  if (!evolutionChainUrl) return [];
  
  if (cache.has(evolutionChainUrl)) {
    return cache.get(evolutionChainUrl);
  }

  const res = await fetch(evolutionChainUrl, { signal });
  if (!res.ok) return [];

  const data = await res.json();
  const parsed = parseEvolutionChain(data.chain);

  cache.set(evolutionChainUrl, parsed);
  return parsed;
}

/**
 * Obtiene información de la especie (descripción de la pokédex en español, cadena evolutiva, etc.)
 */
export async function getPokemonSpecies(idOrName, signal) {
  const url = `${BASE_URL}/pokemon-species/${idOrName}`;
  const res = await fetch(url, { signal });
  if (!res.ok) return null;

  const data = await res.json();
  
  // Buscar descripción en español si está disponible, sino en inglés
  const esEntry = data.flavor_text_entries.find(e => e.language.name === 'es');
  const enEntry = data.flavor_text_entries.find(e => e.language.name === 'en');
  
  const description = (esEntry?.flavor_text || enEntry?.flavor_text || 'Sin descripción disponible.')
    .replace(/\f|\n|\r/g, ' ');

  // Obtener cadena evolutiva si existe
  let evolutionChain = [];
  if (data.evolution_chain?.url) {
    try {
      evolutionChain = await getEvolutionChain(data.evolution_chain.url, signal);
    } catch (err) {
      console.warn('Error al obtener cadena evolutiva:', err);
    }
  }

  // Género ratio
  const genderRate = data.gender_rate; // -1: genderless, otherwise eighths of female
  
  return {
    description,
    captureRate: data.capture_rate,
    baseHappiness: data.base_happiness,
    isLegendary: data.is_legendary,
    isMythical: data.is_mythical,
    genderRate,
    evolutionChain
  };
}

