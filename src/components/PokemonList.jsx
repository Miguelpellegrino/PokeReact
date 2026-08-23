import React from 'react';
import { PokemonCard } from './PokemonCard';
import { AlertCircle, RefreshCw, SearchX } from 'lucide-react';

/**
 * ============================================================================
 * COMPONENTE: PokemonList
 * ============================================================================
 * 
 * Grid contenedor que orquesta el renderizado condicional de:
 * 1. Skeletons de carga
 * 2. Mensajes de error
 * 3. Estados vacíos cuando la búsqueda no coincide
 * 4. Lista de tarjetas de Pokémon
 */
export function PokemonList({
  pokemonList,
  loading,
  error,
  isFavorite,
  onToggleFavorite,
  onSelectPokemon,
  onRetry
}) {
  // 1. ESTADO DE CARGA: Renderizamos 20 tarjetas de skeleton animadas
  if (loading) {
    return (
      <div className="pokemon-grid">
        {Array.from({ length: 20 }).map((_, index) => (
          <div key={index} className="skeleton-card">
            <div className="skeleton-pulse skeleton-line-title" style={{ width: '40%' }} />
            <div className="skeleton-pulse skeleton-circle" />
            <div className="skeleton-pulse skeleton-line-title" />
            <div className="skeleton-pulse skeleton-line-badge" />
          </div>
        ))}
      </div>
    );
  }

  // 2. ESTADO DE ERROR: Mostramos mensaje amigable y botón de reintento
  if (error) {
    return (
      <div className="empty-state">
        <AlertCircle size={48} color="#ef4444" className="empty-state-icon" />
        <h3 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>¡Ups! Algo salió mal</h3>
        <p style={{ maxWidth: '450px', marginBottom: '20px' }}>{error}</p>
        {onRetry && (
          <button className="btn-secondary-action" onClick={onRetry}>
            <RefreshCw size={16} />
            <span>Reintentar</span>
          </button>
        )}
      </div>
    );
  }

  // 3. ESTADO VACÍO: La búsqueda no arrojó resultados
  if (!pokemonList || pokemonList.length === 0) {
    return (
      <div className="empty-state">
        <SearchX size={56} color="#94a3b8" className="empty-state-icon" />
        <h3 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>No se encontraron Pokémon</h3>
        <p>Intenta buscando con otro nombre, número o cambiando el filtro de tipo.</p>
      </div>
    );
  }

  // 4. ESTADO PRINCIPAL: Renderizado de la lista
  return (
    <div className="pokemon-grid">
      {pokemonList.map((pokemon, index) => (
        <PokemonCard
          key={pokemon.id} // Clave única fundamental en React para la reconciliación del DOM Virtual
          pokemon={pokemon}
          index={index}
          isFavorite={isFavorite(pokemon.id)}
          onToggleFavorite={onToggleFavorite}
          onSelect={onSelectPokemon}
        />
      ))}
    </div>
  );
}
