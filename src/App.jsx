import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { SearchAndFilter } from './components/SearchAndFilter';
import { PokemonList } from './components/PokemonList';
import { PokemonModal } from './components/PokemonModal';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { CompareModal } from './components/CompareModal';
import { Pagination } from './components/Pagination';

// Custom Hooks
import { usePokemonList } from './hooks/usePokemonList';
import { useFavorites } from './hooks/useFavorites';
import { useDebounce } from './hooks/useDebounce';

/**
 * ============================================================================
 * COMPONENTE PRINCIPAL: App
 * ============================================================================
 * 
 * Este es el corazón de nuestra aplicación React. Aquí demostramos:
 * 
 * 1. **Composición de Componentes**: La aplicación está dividida en piezas
 *    pequeñas, legibles y reutilizables.
 * 2. **Estado Levantado (Lifting State Up)**: Los estados que necesitan compartir
 *    varios componentes (como el Pokémon seleccionado o la búsqueda) se manejan aquí.
 * 3. **Custom Hooks**: Toda la lógica compleja (fetching de API, persistencia en localStorage,
 *    debouncing) está extraída en hooks propios, manteniendo el componente limpio.
 */
export function App() {
  // ---------------------------------------------------------------------------
  // ESTADOS DE BÚSQUEDA Y FILTRO
  // ---------------------------------------------------------------------------
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  // Aplicamos debounce (400ms) a la búsqueda para no saturar la API
  const debouncedSearch = useDebounce(searchTerm, 400);

  // ---------------------------------------------------------------------------
  // CUSTOM HOOKS
  // ---------------------------------------------------------------------------
  // Hook de favoritos (con sincronización automática en localStorage)
  const {
    favorites,
    toggleFavorite,
    isFavorite,
    clearFavorites,
    favoritesCount
  } = useFavorites();

  // Hook de listado de Pokémon (con paginación, filtros y AbortController)
  const {
    pokemonList,
    loading,
    error,
    page,
    totalPages,
    totalCount,
    goToNextPage,
    goToPrevPage,
    goToPage,
    refetch
  } = usePokemonList(debouncedSearch, selectedType);

  // ---------------------------------------------------------------------------
  // ESTADOS DE MODALES Y COMPARADOR
  // ---------------------------------------------------------------------------
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [compareList, setCompareList] = useState([]);

  // ---------------------------------------------------------------------------
  // MANEJADORES DE ACCIONES (HANDLERS)
  // ---------------------------------------------------------------------------
  const handleAddToCompare = (pokemon) => {
    setCompareList((prev) => {
      // Si ya está en la lista de comparación, lo quitamos
      if (prev.some((p) => p.id === pokemon.id)) {
        return prev.filter((p) => p.id !== pokemon.id);
      }
      // Si ya hay 2, reemplazamos el segundo
      if (prev.length >= 2) {
        return [prev[0], pokemon];
      }
      return [...prev, pokemon];
    });
  };

  const handleRemoveFromCompare = (pokemonId) => {
    setCompareList((prev) => prev.filter((p) => p.id !== pokemonId));
  };

  const handleClearCompare = () => {
    setCompareList([]);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedType('all');
    goToPage(1);
  };

  return (
    <div className="app-container">
      {/* 1. BARRA DE NAVEGACIÓN SUPERIOR */}
      <Navbar
        favoritesCount={favoritesCount}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenCompare={() => setIsCompareOpen(true)}
        compareList={compareList}
        onResetFilters={handleResetFilters}
      />

      {/* 2. CONTENIDO PRINCIPAL */}
      <main className="main-content">
        {/* Banner Hero Explicativo */}
        <section className="hero-banner">
          <h1 className="hero-title">
            Explora la <span>Pokédex Interactiva</span>
          </h1>
          <p className="hero-subtitle">
            Práctica de desarrollo React con PokéAPI en tiempo real. Explora estadísticas,
            tipos elementales, variantes Shiny, favoritos y comparativas.
          </p>
        </section>

        {/* Barra de Búsqueda y Selector de Tipos */}
        <SearchAndFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedType={selectedType}
          onTypeChange={setSelectedType}
          onClearSearch={() => setSearchTerm('')}
        />

        {/* Información de Resultados */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <span>
            {loading ? 'Cargando datos...' : `Mostrando ${pokemonList.length} de ${totalCount} Pokémon`}
          </span>
          {selectedType !== 'all' && (
            <span style={{ textTransform: 'capitalize' }}>
              Filtro activo: <strong>{selectedType}</strong>
            </span>
          )}
        </div>

        {/* Grid de Tarjetas / Skeletons / Errores */}
        <PokemonList
          pokemonList={pokemonList}
          loading={loading}
          error={error}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
          onSelectPokemon={(pokemon) => setSelectedPokemon(pokemon)}
          onRetry={refetch}
        />

        {/* Paginación */}
        {!loading && !error && !debouncedSearch && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={goToPage}
            onPrev={goToPrevPage}
            onNext={goToNextPage}
          />
        )}
      </main>

      {/* 3. MODAL DE DETALLES DEL POKÉMON */}
      {selectedPokemon && (
        <PokemonModal
          pokemon={selectedPokemon}
          onClose={() => setSelectedPokemon(null)}
          isFavorite={isFavorite(selectedPokemon.id)}
          onToggleFavorite={toggleFavorite}
          onAddToCompare={handleAddToCompare}
          isInCompare={compareList.some((p) => p.id === selectedPokemon.id)}
          onChangePokemon={(newPokemon) => setSelectedPokemon(newPokemon)}
        />
      )}

      {/* 4. PANEL LATERAL (DRAWER) DE FAVORITOS */}
      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favorites}
        onRemoveFavorite={toggleFavorite}
        onClearFavorites={clearFavorites}
        onSelectPokemon={(pokemon) => setSelectedPokemon(pokemon)}
      />

      {/* 5. MODAL DEL COMPARADOR DE STATS */}
      <CompareModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        compareList={compareList}
        onRemoveFromCompare={handleRemoveFromCompare}
        onClearCompare={handleClearCompare}
      />
    </div>
  );
}
