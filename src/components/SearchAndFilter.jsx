import React, { useEffect, useState } from 'react';
import { Search, X, Sparkles } from 'lucide-react';
import { TYPE_COLORS, getTypeStyle } from '../utils/typeColors';
import { getPokemonTypes } from '../api/pokeApi';

/**
 * ============================================================================
 * COMPONENTE: SearchAndFilter
 * ============================================================================
 * 
 * Demuestra:
 * 1. **Componentes Controlados (Controlled Components)**: El input de texto está 
 *    sincronizado con el estado padre a través de `value` y `onChange`.
 * 2. **Carga dinámica de tipos**: `useEffect` para solicitar la lista de tipos
 *    a la PokéAPI al inicializar.
 */
export function SearchAndFilter({
  searchTerm,
  onSearchChange,
  selectedType,
  onTypeChange,
  onClearSearch
}) {
  const [types, setTypes] = useState([]);

  useEffect(() => {
    let isMounted = true;
    getPokemonTypes().then((typesList) => {
      if (isMounted) {
        setTypes(typesList);
      }
    }).catch(console.error);

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="filter-section">
      {/* BARRA DE BÚSQUEDA CONTROLADA */}
      <div className="search-bar-wrapper">
        <div className="search-input-container">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            className="search-input"
            placeholder="Buscar Pokémon por nombre o ID (ej: pikachu, 25, mewtwo)..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchTerm && (
            <button 
              className="clear-search-btn" 
              onClick={onClearSearch}
              title="Borrar búsqueda"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {/* FILTRO DE TIPOS POR CHIPS */}
      <div className="type-filter-container">
        {/* Chip para ver Todos */}
        <button
          className={`type-chip ${selectedType === 'all' ? 'active' : ''}`}
          style={{
            background: selectedType === 'all' ? '#ef4444' : undefined,
            borderColor: selectedType === 'all' ? '#ef4444' : undefined
          }}
          onClick={() => onTypeChange('all')}
        >
          <Sparkles size={14} />
          <span>Todos</span>
        </button>

        {/* Chips dinámicos para cada tipo */}
        {types.map((type) => {
          const style = getTypeStyle(type);
          const isActive = selectedType === type;

          return (
            <button
              key={type}
              className={`type-chip ${isActive ? 'active' : ''}`}
              style={{
                background: isActive ? style.gradient : undefined,
                borderColor: isActive ? style.accent : undefined,
                color: isActive ? style.text : undefined
              }}
              onClick={() => onTypeChange(isActive ? 'all' : type)}
            >
              <span>{style.es}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
