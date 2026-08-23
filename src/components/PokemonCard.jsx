import React from 'react';
import { Heart } from 'lucide-react';
import { getTypeStyle, formatPokemonId, capitalize } from '../utils/typeColors';

/**
 * ============================================================================
 * COMPONENTE: PokemonCard
 * ============================================================================
 * 
 * Muestra la información resumida de un Pokémon en formato tarjeta interactiva.
 * 
 * Conceptos clave de React:
 * 1. **Prop Drilling & Callbacks**: Recibe funciones `onSelect` y `onToggleFavorite`
 *    para avisar al componente padre cuando el usuario interactúa.
 * 2. **stopPropagation**: En el botón del corazón, detenemos la propagación del evento
 *    para que hacer click en favoritos no abra el modal del Pokémon.
 * 3. **CSS Variables dinámicas en React**: Pasamos variables CSS (`--card-gradient`, etc.)
 *    directamente en el objeto `style` según el tipo de Pokémon.
 */
export function PokemonCard({ 
  pokemon, 
  index = 0,
  isFavorite = false, 
  onToggleFavorite, 
  onSelect 
}) {
  if (!pokemon) return null;

  const primaryType = pokemon.types[0] || 'normal';
  const typeStyle = getTypeStyle(primaryType);

  // Calculamos la fila (asumiendo ~4 tarjetas por fila) para intercalar la dirección:
  // - Fila 0 (tarjetas 0 a 3): ingresan desde la izquierda
  // - Fila 1 (tarjetas 4 a 7): ingresan desde la derecha
  // - Fila 2 (tarjetas 8 a 11): ingresan desde la izquierda... y así sucesivamente
  const rowIndex = Math.floor(index / 4);
  const isFromLeft = rowIndex % 2 === 0;
  const animationClass = isFromLeft ? 'card-enter-left' : 'card-enter-right';

  // Retardo escalonado (stagger) para que no entren todas a la vez sino con efecto ola
  const staggerDelay = `${(index % 20) * 0.06}s`;

  // Obtener estadísticas clave para mostrar en la tarjeta
  const hp = pokemon.stats.find((s) => s.name === 'hp')?.value || 0;
  const attack = pokemon.stats.find((s) => s.name === 'attack')?.value || 0;
  const defense = pokemon.stats.find((s) => s.name === 'defense')?.value || 0;

  const handleFavoriteClick = (e) => {
    // Evitar que el clic en el corazón dispare el onSelect de la tarjeta
    e.stopPropagation();
    onToggleFavorite(pokemon);
  };

  return (
    <div
      className={`pokemon-card ${animationClass}`}
      style={{
        '--card-gradient': typeStyle.gradient,
        '--card-border-color': typeStyle.border,
        '--card-glow': typeStyle.glow,
        '--card-accent': typeStyle.bg,
        '--anim-delay': staggerDelay
      }}
      onClick={() => onSelect(pokemon)}
    >
      {/* HEADER DE LA TARJETA (NÚMERO Y FAVORITO) */}
      <div className="card-header">
        <span className="card-number">{formatPokemonId(pokemon.id)}</span>
        <button
          className={`card-fav-btn ${isFavorite ? 'is-fav' : ''}`}
          onClick={handleFavoriteClick}
          title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          <Heart 
            size={16} 
            fill={isFavorite ? '#ef4444' : 'none'} 
            color={isFavorite ? '#ef4444' : 'currentColor'} 
          />
        </button>
      </div>

      {/* IMAGEN OFICIAL DEL POKÉMON */}
      <div className="card-image-container">
        <div className="card-image-bg-glow" />
        <img
          src={pokemon.sprites.officialArtwork || pokemon.sprites.frontDefault}
          alt={pokemon.name}
          className="card-image"
          loading="lazy"
        />
      </div>

      {/* INFORMACIÓN Y BADGES DE TIPOS */}
      <div className="card-info">
        <h3 className="card-name">{capitalize(pokemon.name)}</h3>
        <div className="card-types">
          {pokemon.types.map((type) => {
            const badgeStyle = getTypeStyle(type);
            return (
              <span
                key={type}
                className="type-badge"
                style={{
                  background: badgeStyle.gradient,
                  color: badgeStyle.text
                }}
              >
                {badgeStyle.es}
              </span>
            );
          })}
        </div>
      </div>

      {/* MINI STATS EN EL PIE DE LA TARJETA */}
      <div className="card-footer-stats">
        <div className="card-stat-item">
          <span>HP</span>
          <span className="card-stat-value">{hp}</span>
        </div>
        <div className="card-stat-item">
          <span>ATQ</span>
          <span className="card-stat-value">{attack}</span>
        </div>
        <div className="card-stat-item">
          <span>DEF</span>
          <span className="card-stat-value">{defense}</span>
        </div>
      </div>
    </div>
  );
}
