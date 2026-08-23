/**
 * Utilidades para colores, gradientes y traducciones de tipos de Pokémon.
 * Esto permite dar una identidad visual única a cada Pokémon según su tipo primario o secundario.
 */

export const TYPE_COLORS = {
  normal: {
    bg: '#94a3b8',
    gradient: 'linear-gradient(135deg, #94a3b8, #64748b)',
    accent: '#64748b',
    text: '#ffffff',
    border: 'rgba(148, 163, 184, 0.4)',
    glow: 'rgba(148, 163, 184, 0.3)',
    es: 'Normal'
  },
  fire: {
    bg: '#f97316',
    gradient: 'linear-gradient(135deg, #ff5722, #ea580c)',
    accent: '#ea580c',
    text: '#ffffff',
    border: 'rgba(249, 115, 22, 0.5)',
    glow: 'rgba(249, 115, 22, 0.4)',
    es: 'Fuego'
  },
  water: {
    bg: '#0284c7',
    gradient: 'linear-gradient(135deg, #38bdf8, #0284c7)',
    accent: '#0369a1',
    text: '#ffffff',
    border: 'rgba(56, 189, 248, 0.5)',
    glow: 'rgba(56, 189, 248, 0.4)',
    es: 'Agua'
  },
  grass: {
    bg: '#22c55e',
    gradient: 'linear-gradient(135deg, #4ade80, #16a34a)',
    accent: '#15803d',
    text: '#ffffff',
    border: 'rgba(74, 222, 128, 0.5)',
    glow: 'rgba(74, 222, 128, 0.4)',
    es: 'Planta'
  },
  electric: {
    bg: '#eab308',
    gradient: 'linear-gradient(135deg, #facc15, #ca8a04)',
    accent: '#a16207',
    text: '#0f172a',
    border: 'rgba(250, 204, 21, 0.6)',
    glow: 'rgba(250, 204, 21, 0.5)',
    es: 'Eléctrico'
  },
  ice: {
    bg: '#06b6d4',
    gradient: 'linear-gradient(135deg, #67e8f9, #0891b2)',
    accent: '#0e7490',
    text: '#0f172a',
    border: 'rgba(103, 232, 249, 0.5)',
    glow: 'rgba(103, 232, 249, 0.4)',
    es: 'Hielo'
  },
  fighting: {
    bg: '#dc2626',
    gradient: 'linear-gradient(135deg, #ef4444, #b91c1c)',
    accent: '#991b1b',
    text: '#ffffff',
    border: 'rgba(239, 68, 68, 0.5)',
    glow: 'rgba(239, 68, 68, 0.4)',
    es: 'Lucha'
  },
  poison: {
    bg: '#a855f7',
    gradient: 'linear-gradient(135deg, #c084fc, #9333ea)',
    accent: '#7e22ce',
    text: '#ffffff',
    border: 'rgba(192, 132, 252, 0.5)',
    glow: 'rgba(192, 132, 252, 0.4)',
    es: 'Veneno'
  },
  ground: {
    bg: '#d97706',
    gradient: 'linear-gradient(135deg, #fbbf24, #b45309)',
    accent: '#92400e',
    text: '#ffffff',
    border: 'rgba(251, 191, 36, 0.5)',
    glow: 'rgba(251, 191, 36, 0.4)',
    es: 'Tierra'
  },
  flying: {
    bg: '#818cf8',
    gradient: 'linear-gradient(135deg, #a5b4fc, #6366f1)',
    accent: '#4f46e5',
    text: '#ffffff',
    border: 'rgba(165, 180, 252, 0.5)',
    glow: 'rgba(165, 180, 252, 0.4)',
    es: 'Volador'
  },
  psychic: {
    bg: '#ec4899',
    gradient: 'linear-gradient(135deg, #f472b6, #db2777)',
    accent: '#be185d',
    text: '#ffffff',
    border: 'rgba(244, 114, 182, 0.5)',
    glow: 'rgba(244, 114, 182, 0.4)',
    es: 'Psíquico'
  },
  bug: {
    bg: '#84cc16',
    gradient: 'linear-gradient(135deg, #a3e635, #65a30d)',
    accent: '#4d7c0f',
    text: '#0f172a',
    border: 'rgba(163, 230, 53, 0.5)',
    glow: 'rgba(163, 230, 53, 0.4)',
    es: 'Bicho'
  },
  rock: {
    bg: '#78716c',
    gradient: 'linear-gradient(135deg, #a8a29e, #57534e)',
    accent: '#44403c',
    text: '#ffffff',
    border: 'rgba(168, 162, 158, 0.5)',
    glow: 'rgba(168, 162, 158, 0.4)',
    es: 'Roca'
  },
  ghost: {
    bg: '#6366f1',
    gradient: 'linear-gradient(135deg, #818cf8, #4338ca)',
    accent: '#3730a3',
    text: '#ffffff',
    border: 'rgba(129, 140, 248, 0.5)',
    glow: 'rgba(129, 140, 248, 0.4)',
    es: 'Fantasma'
  },
  dragon: {
    bg: '#7c3aed',
    gradient: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    accent: '#5b21b6',
    text: '#ffffff',
    border: 'rgba(139, 92, 246, 0.5)',
    glow: 'rgba(139, 92, 246, 0.4)',
    es: 'Dragón'
  },
  steel: {
    bg: '#64748b',
    gradient: 'linear-gradient(135deg, #94a3b8, #475569)',
    accent: '#334155',
    text: '#ffffff',
    border: 'rgba(148, 163, 184, 0.5)',
    glow: 'rgba(148, 163, 184, 0.4)',
    es: 'Acero'
  },
  fairy: {
    bg: '#f43f5e',
    gradient: 'linear-gradient(135deg, #fb7185, #e11d48)',
    accent: '#be123c',
    text: '#ffffff',
    border: 'rgba(251, 113, 133, 0.5)',
    glow: 'rgba(251, 113, 133, 0.4)',
    es: 'Hada'
  },
  dark: {
    bg: '#334155',
    gradient: 'linear-gradient(135deg, #475569, #1e293b)',
    accent: '#0f172a',
    text: '#ffffff',
    border: 'rgba(71, 85, 105, 0.5)',
    glow: 'rgba(71, 85, 105, 0.4)',
    es: 'Siniestro'
  }
};

export const STAT_NAMES = {
  hp: { name: 'PS', max: 255, color: '#22c55e' },
  attack: { name: 'Ataque', max: 190, color: '#ef4444' },
  defense: { name: 'Defensa', max: 230, color: '#3b82f6' },
  'special-attack': { name: 'Atq. Esp.', max: 194, color: '#f59e0b' },
  'special-defense': { name: 'Def. Esp.', max: 230, color: '#8b5cf6' },
  speed: { name: 'Velocidad', max: 200, color: '#ec4899' }
};

export function getTypeStyle(type) {
  const normalized = type?.toLowerCase() || 'normal';
  return TYPE_COLORS[normalized] || TYPE_COLORS.normal;
}

export function formatPokemonId(id) {
  return `#${String(id).padStart(3, '0')}`;
}

export function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}
