import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * ============================================================================
 * COMPONENTE: Pagination
 * ============================================================================
 * 
 * Componente reutilizable para navegar entre páginas con cálculo inteligente de rangos.
 */
export function Pagination({ currentPage, totalPages, onPageChange, onPrev, onNext }) {
  if (totalPages <= 1) return null;

  // Generar rango de números de página con elipsis si son muchas páginas
  const getPageNumbers = () => {
    const pages = [];
    const delta = 2; // Número de páginas a mostrar a los lados de la página actual

    const left = Math.max(1, currentPage - delta);
    const right = Math.min(totalPages, currentPage + delta);

    for (let i = left; i <= right; i++) {
      pages.push(i);
    }

    // Agregar elipsis y extremos si corresponde
    if (left > 1) {
      if (left > 2) pages.unshift('...');
      pages.unshift(1);
    }
    if (right < totalPages) {
      if (right < totalPages - 1) pages.push('...');
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <nav className="pagination-wrapper" aria-label="Navegación de páginas">
      {/* Botón Anterior */}
      <button
        className="page-btn"
        onClick={onPrev}
        disabled={currentPage === 1}
        title="Página anterior"
      >
        <ChevronLeft size={18} />
        <span>Anterior</span>
      </button>

      {/* Números de página */}
      {getPageNumbers().map((item, index) => {
        if (item === '...') {
          return (
            <span key={`ellipsis-${index}`} style={{ padding: '0 4px', color: 'var(--text-muted)' }}>
              ...
            </span>
          );
        }

        return (
          <button
            key={item}
            className={`page-btn ${currentPage === item ? 'active' : ''}`}
            onClick={() => onPageChange(item)}
          >
            {item}
          </button>
        );
      })}

      {/* Botón Siguiente */}
      <button
        className="page-btn"
        onClick={onNext}
        disabled={currentPage === totalPages}
        title="Página siguiente"
      >
        <span>Siguiente</span>
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}
