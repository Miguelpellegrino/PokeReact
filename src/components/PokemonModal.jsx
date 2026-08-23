import React, { useState, useEffect } from 'react';
import { X, Heart, Sparkles, Volume2, Scale, ShieldCheck, GitCommit, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { getTypeStyle, STAT_NAMES, formatPokemonId, capitalize } from '../utils/typeColors';
import { getPokemonSpecies, getPokemonByNameOrId } from '../api/pokeApi';

/**
 * ============================================================================
 * COMPONENTE: PokemonModal
 * ============================================================================
 * 
 * Modal completo con detalles avanzados del Pokémon:
 * - Estadísticas base con barras proporcionales
 * - Switch entre sprite normal y Shiny (variocolor)
 * - Reproductor de grito (Cry) oficial
 * - Habilidades, peso, altura y descripción de la Pokédex
 * - Navegación de evoluciones (Anterior / Siguiente) y flujo interactivo
 */
export function PokemonModal({
  pokemon,
  onClose,
  isFavorite,
  onToggleFavorite,
  onAddToCompare,
  isInCompare,
  onChangePokemon
}) {
  const [isShiny, setIsShiny] = useState(false);
  const [speciesInfo, setSpeciesInfo] = useState(null);
  const [loadingSpecies, setLoadingSpecies] = useState(true);
  const [loadingTransition, setLoadingTransition] = useState(false);

  // Escuchar la tecla ESC para cerrar el modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Evitar scroll en el fondo mientras el modal está abierto
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  // Cargar descripción de la especie y cadena evolutiva
  useEffect(() => {
    let isMounted = true;
    if (pokemon?.id) {
      setLoadingSpecies(true);
      getPokemonSpecies(pokemon.id)
        .then((data) => {
          if (isMounted) {
            setSpeciesInfo(data);
          }
        })
        .finally(() => {
          if (isMounted) setLoadingSpecies(false);
        });
    }

    return () => {
      isMounted = false;
    };
  }, [pokemon?.id]);

  if (!pokemon) return null;

  // Cambiar a otra evolución (ej: al hacer clic en un botón o etapa evolutiva)
  const handleNavigateEvolution = async (targetNameOrId) => {
    if (!onChangePokemon || !targetNameOrId) return;
    try {
      setLoadingTransition(true);
      const newPokemon = await getPokemonByNameOrId(targetNameOrId);
      onChangePokemon(newPokemon);
    } catch (err) {
      console.error('Error al cambiar de evolución:', err);
    } finally {
      setLoadingTransition(false);
    }
  };

  const primaryType = pokemon.types[0] || 'normal';
  const typeStyle = getTypeStyle(primaryType);

  // Cadena de evoluciones
  const evolutionChain = speciesInfo?.evolutionChain || [];
  const hasEvolutions = evolutionChain.length > 1;

  // Encontrar el índice del pokémon actual dentro de la cadena
  const currentEvoIndex = evolutionChain.findIndex(
    (e) => e.name.toLowerCase() === pokemon.name.toLowerCase() || e.id === pokemon.id
  );

  const prevEvolution = currentEvoIndex > 0 ? evolutionChain[currentEvoIndex - 1] : null;
  const nextEvolution = currentEvoIndex >= 0 && currentEvoIndex < evolutionChain.length - 1 
    ? evolutionChain[currentEvoIndex + 1] 
    : null;

  // Reproducir sonido oficial del pokémon
  const playCry = () => {
    if (pokemon.cries) {
      const audio = new Audio(pokemon.cries);
      audio.volume = 0.35;
      audio.play().catch(console.error);
    }
  };

  const spriteToShow = isShiny
    ? pokemon.sprites.officialShiny || pokemon.sprites.frontShiny
    : pokemon.sprites.officialArtwork || pokemon.sprites.frontDefault;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      {/* Contenedor del Modal (detenemos la propagación para que hacer click adentro no cierre) */}
      <div 
        className="modal-card" 
        onClick={(e) => e.stopPropagation()}
        style={{
          '--modal-header-gradient': typeStyle.gradient
        }}
      >
        {/* CABECERA CON SPRITE Y TÍTULO */}
        <div className="modal-header-bg">
          <button className="modal-close-btn" onClick={onClose} title="Cerrar (Esc)">
            <X size={20} />
          </button>

          <span style={{ 
            fontSize: '0.9rem', 
            fontWeight: 800, 
            letterSpacing: '0.1em', 
            opacity: 0.85, 
            color: typeStyle.text 
          }}>
            {formatPokemonId(pokemon.id)}
          </span>

          <h2 style={{ 
            fontSize: '2rem', 
            color: typeStyle.text, 
            marginBottom: '10px' 
          }}>
            {capitalize(pokemon.name)}
          </h2>

          <div className="card-types" style={{ marginBottom: '16px' }}>
            {pokemon.types.map((type) => {
              const badge = getTypeStyle(type);
              return (
                <span
                  key={type}
                  className="type-badge"
                  style={{
                    background: 'rgba(0, 0, 0, 0.35)',
                    color: '#ffffff',
                    border: '1px solid rgba(255, 255, 255, 0.3)'
                  }}
                >
                  {badge.es}
                </span>
              );
            })}
          </div>

          <div className="modal-sprite-container">
            <img src={spriteToShow} alt={pokemon.name} className="modal-sprite" />
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            {/* Botón para alternar Shiny */}
            <button
              className="modal-shiny-toggle"
              onClick={() => setIsShiny(!isShiny)}
              title="Ver versión Shiny (variocolor)"
            >
              <Sparkles size={14} color="#fef08a" />
              <span>{isShiny ? 'Ver Normal' : 'Ver Shiny ✨'}</span>
            </button>

            {/* Botón para reproducir grito */}
            {pokemon.cries && (
              <button
                className="modal-shiny-toggle"
                onClick={playCry}
                title="Escuchar sonido / grito"
                style={{ color: '#ffffff' }}
              >
                <Volume2 size={14} />
                <span>Grito</span>
              </button>
            )}
          </div>
        </div>

        {/* CUERPO DEL MODAL */}
        <div className="modal-body">
          {/* DESCRIPCIÓN POKÉDEX */}
          <div className="modal-description">
            {loadingSpecies ? (
              <span>Cargando descripción de la Pokédex...</span>
            ) : (
              <span>"{speciesInfo?.description || 'Un fascinante espécimen del mundo Pokémon.'}"</span>
            )}
          </div>

          {/* PROPIEDADES FÍSICAS (ALTURA, PESO, EXP) */}
          <div className="modal-grid-props">
            <div className="prop-box">
              <div className="prop-label">Altura</div>
              <div className="prop-value">{pokemon.height} m</div>
            </div>
            <div className="prop-box">
              <div className="prop-label">Peso</div>
              <div className="prop-value">{pokemon.weight} kg</div>
            </div>
            <div className="prop-box">
              <div className="prop-label">Exp. Base</div>
              <div className="prop-value">{pokemon.baseExperience || 'N/A'} XP</div>
            </div>
          </div>

          {/* HABILIDADES */}
          <div>
            <h4 style={{ fontSize: '0.95rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck size={16} color="#38bdf8" />
              Habilidades
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {pokemon.abilities.map((ability) => (
                <span
                  key={ability.name}
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-glass)',
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.82rem',
                    textTransform: 'capitalize'
                  }}
                >
                  {ability.name.replace('-', ' ')}
                  {ability.isHidden && (
                    <span style={{ color: '#f59e0b', marginLeft: '6px', fontSize: '0.72rem' }}>
                      (Oculta)
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* BARRAS DE ESTADÍSTICAS */}
          <div>
            <h4 style={{ fontSize: '0.95rem', marginBottom: '14px' }}>Estadísticas Base</h4>
            <div className="stats-container">
              {pokemon.stats.map((stat) => {
                const config = STAT_NAMES[stat.name] || { name: stat.name, max: 200, color: '#3b82f6' };
                const percentage = Math.min(100, Math.round((stat.value / config.max) * 100));

                return (
                  <div key={stat.name} className="stat-row">
                    <span className="stat-name-label">{config.name}</span>
                    <span className="stat-number-label">{stat.value}</span>
                    <div className="stat-bar-track">
                      <div
                        className="stat-bar-fill"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: config.color
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECCIÓN DE CADENA EVOLUTIVA (Solo si tiene evoluciones) */}
          {hasEvolutions && (
            <div className="evolution-section">
              <div className="evolution-section-header">
                <div className="evolution-section-title">
                  <GitCommit size={18} color="#38bdf8" />
                  <span>Cadena Evolutiva</span>
                  {loadingTransition && <Loader2 size={16} className="brand-ball" style={{ animation: 'spinSlow 1s linear infinite' }} />}
                </div>

                {/* Botones de navegación entre evoluciones */}
                <div className="evolution-nav-controls">
                  {prevEvolution && (
                    <button
                      className="evolution-nav-btn"
                      onClick={() => handleNavigateEvolution(prevEvolution.name)}
                      disabled={loadingTransition}
                      title={`Ir a ${capitalize(prevEvolution.name)}`}
                    >
                      <ChevronLeft size={14} />
                      <span>{capitalize(prevEvolution.name)}</span>
                    </button>
                  )}

                  {nextEvolution && (
                    <button
                      className="evolution-nav-btn"
                      onClick={() => handleNavigateEvolution(nextEvolution.name)}
                      disabled={loadingTransition}
                      title={`Evolucionar a ${capitalize(nextEvolution.name)}`}
                      style={{ borderColor: 'rgba(56, 189, 248, 0.4)', color: '#38bdf8' }}
                    >
                      <span>{capitalize(nextEvolution.name)}</span>
                      <ChevronRight size={14} />
                    </button>
                  )}
                </div>
              </div>

              {/* Diagrama interactivo de flujo evolutivo */}
              <div className="evolution-chain-flow">
                {evolutionChain.map((evo, idx) => {
                  const isCurrent = evo.name.toLowerCase() === pokemon.name.toLowerCase() || evo.id === pokemon.id;

                  return (
                    <React.Fragment key={evo.name}>
                      {/* Nodo del Pokémon */}
                      <div
                        className={`evolution-card ${isCurrent ? 'active' : ''}`}
                        onClick={() => !isCurrent && handleNavigateEvolution(evo.name)}
                        title={isCurrent ? 'Pokémon actual' : `Ver ${capitalize(evo.name)}`}
                        style={{ cursor: isCurrent ? 'default' : 'pointer' }}
                      >
                        {evo.sprite ? (
                          <img src={evo.sprite} alt={evo.name} className="evolution-card-sprite" />
                        ) : (
                          <div style={{ width: 52, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>?</div>
                        )}
                        <span className="evolution-card-name">{capitalize(evo.name)}</span>
                        {evo.id && <span className="evolution-card-id">{formatPokemonId(evo.id)}</span>}
                      </div>

                      {/* Flecha y condición de evolución hacia la siguiente etapa */}
                      {idx < evolutionChain.length - 1 && (
                        <div className="evolution-trigger-badge">
                          <ChevronRight size={16} color="var(--text-muted)" />
                          {evolutionChain[idx + 1].minLevel && (
                            <span>Nv. {evolutionChain[idx + 1].minLevel}</span>
                          )}
                          {evolutionChain[idx + 1].item && (
                            <span style={{ fontSize: '0.65rem', textTransform: 'capitalize' }}>
                              {evolutionChain[idx + 1].item}
                            </span>
                          )}
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          )}

          {/* ACCIONES DEL MODAL */}
          <div className="modal-actions">
            {/* Agregar/Quitar de Favoritos */}
            <button
              className="btn-primary-action"
              onClick={() => onToggleFavorite(pokemon)}
              style={{
                background: isFavorite ? '#334155' : 'var(--accent-primary)'
              }}
            >
              <Heart size={18} fill={isFavorite ? '#ef4444' : 'none'} color={isFavorite ? '#ef4444' : 'white'} />
              <span>{isFavorite ? 'En Favoritos' : 'Añadir a Favoritos'}</span>
            </button>

            {/* Añadir a Comparación */}
            <button
              className="btn-secondary-action"
              onClick={() => onAddToCompare(pokemon)}
              style={{
                borderColor: isInCompare ? '#3b82f6' : undefined,
                color: isInCompare ? '#38bdf8' : undefined
              }}
            >
              <Scale size={18} />
              <span>{isInCompare ? 'En Comparador' : 'Comparar'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
