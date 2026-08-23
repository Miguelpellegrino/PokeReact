import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

const FAVORITES_STORAGE_KEY = 'pokereact_favorites_v1';

/**
 * ============================================================================
 * CUSTOM HOOK: useFavorites
 * ============================================================================
 * 
 * Gestiona el estado de los Pokémon favoritos del usuario y los sincroniza
 * de forma reactiva con el localStorage del navegador.
 * 
 * Conceptos clave de React:
 * 1. **Lazy Initial State**: Pasamos una función a `useState(() => ...)` para que
 *    la lectura del `localStorage` solo se ejecute una única vez en el montaje inicial,
 *    evitando lecturas sincrónicas costosas en cada re-render.
 * 2. **Inmutabilidad**: Usamos métodos inmutables (`filter`, `[...prev, item]`)
 *    para actualizar el estado sin mutar el array original.
 * 3. **Efectos Secundarios (`useEffect`)**: Para persistir los cambios a `localStorage`.
 */
export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const item = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.error('Error al leer favoritos de localStorage:', error);
      return [];
    }
  });

  // Efecto que guarda en localStorage cada vez que la lista de favoritos cambia
  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error('Error al guardar favoritos en localStorage:', error);
    }
  }, [favorites]);

  /**
   * Agrega o elimina un Pokémon de la lista de favoritos
   * @param {Object} pokemon - Objeto con datos del Pokémon
   */
  const toggleFavorite = (pokemon) => {
    setFavorites((prevFavorites) => {
      const exists = prevFavorites.some((fav) => fav.id === pokemon.id);
      
      if (exists) {
        // Eliminar manteniendo inmutabilidad
        return prevFavorites.filter((fav) => fav.id !== pokemon.id);
      } else {
        // Disparar confeti sutil de celebración al añadir
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#ef4444', '#fbbf24', '#3b82f6', '#10b981']
        });
        
        // Agregar nuevo elemento (guardamos solo lo necesario para ahorrar espacio)
        const summary = {
          id: pokemon.id,
          name: pokemon.name,
          types: pokemon.types,
          sprites: pokemon.sprites,
          height: pokemon.height,
          weight: pokemon.weight,
          stats: pokemon.stats
        };
        return [...prevFavorites, summary];
      }
    });
  };

  /**
   * Verifica si un Pokémon específico está en favoritos
   * @param {number|string} pokemonId 
   */
  const isFavorite = (pokemonId) => {
    return favorites.some((fav) => fav.id === Number(pokemonId) || fav.name === pokemonId);
  };

  /**
   * Vacía toda la lista de favoritos
   */
  const clearFavorites = () => {
    setFavorites([]);
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite,
    clearFavorites,
    favoritesCount: favorites.length
  };
}
