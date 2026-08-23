import React, { useEffect } from 'react';
import { X, Trash2, Heart, ArrowRight } from 'lucide-react';
import { formatPokemonId, capitalize } from '../utils/typeColors';

/**
 * ============================================================================
 * COMPONENTE: FavoritesDrawer
 * ============================================================================
 * 
 * Panel lateral para consultar y administrar los Pokémon favoritos guardados en localStorage.
 */
export function FavoritesDrawer({
  isOpen,
  onClose,
  favorites = [],
  onRemoveFavorite,
  onClearFavorites,
  onSelectPokemon
}) {
  // Manejo de la tecla Escape para cerrar el drawer
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* FONDO OSCURO CON BLUR */}
      <div className="drawer-backdrop" onClick={onClose} />

      {/* PANEL LATERAL */}
      <aside className="drawer-panel">
        {/* CABECERA */}
        <div className="drawer-header">
          <h3 className="drawer-title">
            <Heart size={20} fill="#ef4444" color="#ef4444" />
            Mis Favoritos ({favorites.length})
          </h3>
          <button className="clear-search-btn" onClick={onClose} title="Cerrar">
            <X size={20} />
          </button>
        </div>

        {/* CONTENIDO DE FAVORITOS */}
        <div className="drawer-content">
          {favorites.length === 0 ? (
            <div className="empty-state" style={{ padding: '40px 10px' }}>
              <Heart size={48} color="#64748b" className="empty-state-icon" />
              <h4>Aún no tienes favoritos</h4>
              <p style={{ fontSize: '0.88rem', marginTop: '6px' }}>
                Haz clic en el corazón de cualquier Pokémon para guardarlo aquí.
              </p>
            </div>
          ) : (
            <>
              {favorites.map((pokemon) => (
                <div
                  key={pokemon.id}
                  className="fav-item"
                  onClick={() => {
                    onSelectPokemon(pokemon);
                    onClose();
                  }}
                >
                  <img
                    src={pokemon.sprites?.frontDefault || pokemon.sprites?.officialArtwork}
                    alt={pokemon.name}
                    className="fav-item-sprite"
                  />
                  <div className="fav-item-info">
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {formatPokemonId(pokemon.id)}
                    </span>
                    <div className="fav-item-name">{capitalize(pokemon.name)}</div>
                  </div>

                  <button
                    className="fav-remove-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveFavorite(pokemon);
                    }}
                    title="Eliminar de favoritos"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </>
          )}
        </div>

        {/* PIE DEL DRAWER CON ACCIÓN PARA VACIAR */}
        {favorites.length > 0 && (
          <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border-glass)' }}>
            <button
              className="btn-secondary-action"
              style={{ width: '100%', borderColor: 'rgba(239, 68, 68, 0.3)', color: '#f87171' }}
              onClick={onClearFavorites}
            >
              <Trash2 size={16} />
              <span>Vaciar Favoritos</span>
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
