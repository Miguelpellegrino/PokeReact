import React, { useEffect } from 'react';
import { X, Scale, Trash2, Award, Zap } from 'lucide-react';
import { STAT_NAMES, formatPokemonId, capitalize, getTypeStyle } from '../utils/typeColors';

/**
 * ============================================================================
 * COMPONENTE: CompareModal
 * ============================================================================
 * 
 * Comparador visual entre 2 Pokémon seleccionados:
 * - Compara HP, Ataque, Defensa, Ataque Especial, Defensa Especial y Velocidad.
 * - Destaca visualmente qué Pokémon tiene ventaja en cada estadística.
 * - Calcula la suma total de estadísticas base (Total BST).
 */
export function CompareModal({
  isOpen,
  onClose,
  compareList = [],
  onRemoveFromCompare,
  onClearCompare
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const [p1, p2] = compareList;

  const getStatValue = (pokemon, statKey) => {
    if (!pokemon) return 0;
    return pokemon.stats.find((s) => s.name === statKey)?.value || 0;
  };

  const calculateTotalStats = (pokemon) => {
    if (!pokemon) return 0;
    return pokemon.stats.reduce((acc, curr) => acc + curr.value, 0);
  };

  const total1 = calculateTotalStats(p1);
  const total2 = calculateTotalStats(p2);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div 
        className="modal-card" 
        style={{ maxWidth: '800px' }} 
        onClick={(e) => e.stopPropagation()}
      >
        {/* CABECERA */}
        <div className="modal-header-bg" style={{ background: 'linear-gradient(135deg, #1e293b, #0f172a)' }}>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <Scale size={24} color="#38bdf8" />
            <h2 style={{ fontSize: '1.6rem' }}>Comparador de Estadísticas</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '6px' }}>
            {compareList.length === 0 && 'Selecciona 2 Pokémon desde sus tarjetas o modales para compararlos.'}
            {compareList.length === 1 && 'Selecciona 1 Pokémon más para ver la comparativa frente a frente.'}
            {compareList.length === 2 && '¡Comparativa lista! Revisa las diferencias de estadísticas abajo.'}
          </p>
        </div>

        <div className="modal-body">
          {/* SLOTS DE COMPARACIÓN */}
          <div className="compare-container">
            {/* POKÉMON 1 */}
            <div className={`compare-slot ${p1 ? 'filled' : ''}`}>
              {p1 ? (
                <>
                  <button 
                    className="fav-remove-btn" 
                    style={{ position: 'absolute', top: 12, right: 12 }}
                    onClick={() => onRemoveFromCompare(p1.id)}
                    title="Quitar"
                  >
                    <Trash2 size={16} />
                  </button>
                  <img
                    src={p1.sprites.officialArtwork || p1.sprites.frontDefault}
                    alt={p1.name}
                    style={{ width: '110px', height: '110px', objectFit: 'contain' }}
                  />
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {formatPokemonId(p1.id)}
                  </span>
                  <h3 style={{ fontSize: '1.2rem', marginTop: '2px' }}>{capitalize(p1.name)}</h3>
                  <div style={{ fontSize: '0.85rem', color: '#38bdf8', fontWeight: 700, marginTop: '4px' }}>
                    Total: {total1} PTS
                  </div>
                </>
              ) : (
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Ranura 1 Vacía
                </span>
              )}
            </div>

            {/* VS BADGE */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="vs-badge">VS</div>
            </div>

            {/* POKÉMON 2 */}
            <div className={`compare-slot ${p2 ? 'filled' : ''}`}>
              {p2 ? (
                <>
                  <button 
                    className="fav-remove-btn" 
                    style={{ position: 'absolute', top: 12, right: 12 }}
                    onClick={() => onRemoveFromCompare(p2.id)}
                    title="Quitar"
                  >
                    <Trash2 size={16} />
                  </button>
                  <img
                    src={p2.sprites.officialArtwork || p2.sprites.frontDefault}
                    alt={p2.name}
                    style={{ width: '110px', height: '110px', objectFit: 'contain' }}
                  />
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {formatPokemonId(p2.id)}
                  </span>
                  <h3 style={{ fontSize: '1.2rem', marginTop: '2px' }}>{capitalize(p2.name)}</h3>
                  <div style={{ fontSize: '0.85rem', color: '#38bdf8', fontWeight: 700, marginTop: '4px' }}>
                    Total: {total2} PTS
                  </div>
                </>
              ) : (
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Ranura 2 Vacía
                </span>
              )}
            </div>
          </div>

          {/* TABLA COMPARATIVA DE STATS */}
          {p1 && p2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h4 style={{ fontSize: '1rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '8px' }}>
                Estadísticas Cara a Cara
              </h4>

              {Object.keys(STAT_NAMES).map((statKey) => {
                const statMeta = STAT_NAMES[statKey];
                const val1 = getStatValue(p1, statKey);
                const val2 = getStatValue(p2, statKey);

                const isP1Higher = val1 > val2;
                const isP2Higher = val2 > val1;

                return (
                  <div 
                    key={statKey}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '80px 1fr 110px 1fr 80px',
                      alignItems: 'center',
                      gap: '10px',
                      fontSize: '0.88rem'
                    }}
                  >
                    {/* Valor Pokémon 1 */}
                    <div 
                      style={{ 
                        textAlign: 'right', 
                        fontWeight: 700, 
                        color: isP1Higher ? '#4ade80' : 'var(--text-primary)' 
                      }}
                    >
                      {val1} {isP1Higher && '🔥'}
                    </div>

                    {/* Barra Izquierda (P1) */}
                    <div className="stat-bar-track" style={{ transform: 'rotate(180deg)' }}>
                      <div 
                        className="stat-bar-fill" 
                        style={{ 
                          width: `${Math.min(100, (val1 / statMeta.max) * 100)}%`,
                          backgroundColor: isP1Higher ? '#22c55e' : statMeta.color
                        }} 
                      />
                    </div>

                    {/* Nombre del Stat */}
                    <div style={{ textAlign: 'center', fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                      {statMeta.name}
                    </div>

                    {/* Barra Derecha (P2) */}
                    <div className="stat-bar-track">
                      <div 
                        className="stat-bar-fill" 
                        style={{ 
                          width: `${Math.min(100, (val2 / statMeta.max) * 100)}%`,
                          backgroundColor: isP2Higher ? '#22c55e' : statMeta.color
                        }} 
                      />
                    </div>

                    {/* Valor Pokémon 2 */}
                    <div 
                      style={{ 
                        textAlign: 'left', 
                        fontWeight: 700, 
                        color: isP2Higher ? '#4ade80' : 'var(--text-primary)' 
                      }}
                    >
                      {isP2Higher && '🔥'} {val2}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ACCIÓN LIMPIAR */}
          {compareList.length > 0 && (
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
              <button className="btn-secondary-action" onClick={onClearCompare}>
                <Trash2 size={16} />
                <span>Limpiar Comparador</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
