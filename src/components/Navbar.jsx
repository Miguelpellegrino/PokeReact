import React from 'react';
import { Heart, Scale, Sparkles } from 'lucide-react';

/**
 * ============================================================================
 * COMPONENTE: Navbar
 * ============================================================================
 * 
 * Props que recibe:
 * - favoritesCount (number): Cantidad de pokémon en favoritos para el badge.
 * - onOpenFavorites (function): Función callback para abrir el drawer de favoritos.
 * - onOpenCompare (function): Función callback para abrir el comparador.
 * - compareList (array): Lista de pokémon seleccionados para comparar.
 * - onResetFilters (function): Para volver a la vista principal.
 */
export function Navbar({ 
  favoritesCount = 0, 
  onOpenFavorites, 
  onOpenCompare, 
  compareList = [],
  onResetFilters 
}) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        {/* LOGO / BRANDING */}
        <div className="brand" onClick={onResetFilters} title="Volver al inicio">
          <div className="brand-icon-wrapper">
            <img 
              src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" 
              alt="Pokeball" 
              className="brand-ball"
            />
          </div>
          <div className="brand-title">
            PokeReact
            <span className="brand-badge">React & PokéAPI</span>
          </div>
        </div>

        {/* ACCIONES DE NAVEGACIÓN */}
        <div className="nav-actions">
          {/* Botón de Comparador */}
          <button 
            className={`nav-btn ${compareList.length > 0 ? 'active' : ''}`}
            onClick={onOpenCompare}
            title="Comparar estadísticas de 2 Pokémon"
          >
            <Scale size={18} />
            <span>Comparar</span>
            {compareList.length > 0 && (
              <span className="nav-badge-count" style={{ background: '#3b82f6' }}>
                {compareList.length}/2
              </span>
            )}
          </button>

          {/* Botón de Favoritos con Badge Reactivo */}
          <button 
            className={`nav-btn ${favoritesCount > 0 ? 'active' : ''}`}
            onClick={onOpenFavorites}
            title="Ver mis Pokémon favoritos"
          >
            <Heart size={18} fill={favoritesCount > 0 ? '#ef4444' : 'none'} color={favoritesCount > 0 ? '#ef4444' : 'currentColor'} />
            <span>Favoritos</span>
            {favoritesCount > 0 && (
              <span className="nav-badge-count">{favoritesCount}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
