import { useState, useEffect, useCallback } from 'react';
import { getPokemonList, getPokemonByNameOrId, getPokemonByType } from '../api/pokeApi';

const PAGE_SIZE = 20;

/**
 * ============================================================================
 * CUSTOM HOOK: usePokemonList
 * ============================================================================
 * 
 * Centraliza la lógica de obtención de Pokémon, control de páginas, filtros
 * por tipo y búsquedas por nombre o ID.
 * 
 * Conceptos clave de React:
 * 1. **AbortController**: Para cancelar peticiones en curso si el usuario cambia
 *    de página o filtro rápidamente, evitando condiciones de carrera (race conditions).
 * 2. **Gestión de Estados Múltiples**: `loading`, `error`, `pokemonList`, `totalCount`.
 * 3. **Array de Dependencias en useEffect**: Cómo y cuándo se re-ejecuta un efecto
 *    según cambien `page`, `selectedType` o `debouncedSearch`.
 */
export function usePokemonList(debouncedSearch, selectedType) {
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Reiniciar a la página 1 cuando cambia la búsqueda o el tipo
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, selectedType]);

  const fetchData = useCallback(async (signal) => {
    setLoading(true);
    setError(null);

    try {
      // 1. CASO A: Búsqueda específica por nombre o ID
      if (debouncedSearch && debouncedSearch.trim() !== '') {
        const cleanQuery = debouncedSearch.trim().toLowerCase();
        try {
          const singlePokemon = await getPokemonByNameOrId(cleanQuery, signal);
          setPokemonList([singlePokemon]);
          setTotalCount(1);
        } catch {
          setPokemonList([]);
          setTotalCount(0);
          setError(`No se encontró ningún Pokémon con el nombre o ID "${debouncedSearch}".`);
        }
        return;
      }

      // 2. CASO B: Filtrado por Tipo elemental (Fuego, Agua, etc.)
      if (selectedType && selectedType !== 'all') {
        const typePokemon = await getPokemonByType(selectedType, signal);
        
        // Paginamos localmente la lista devuelta por el tipo
        const offset = (page - 1) * PAGE_SIZE;
        const pagedResults = typePokemon.slice(offset, offset + PAGE_SIZE);

        setPokemonList(pagedResults);
        setTotalCount(typePokemon.length);
        return;
      }

      // 3. CASO C: Listado general paginado de la PokéAPI
      const offset = (page - 1) * PAGE_SIZE;
      const data = await getPokemonList(PAGE_SIZE, offset, signal);

      setPokemonList(data.results);
      setTotalCount(data.total);
    } catch (err) {
      // Si la petición fue abortada intencionalmente por el cleanup, no mostramos error
      if (err.name !== 'AbortError') {
        console.error('Error cargando Pokémon:', err);
        setError('Ocurrió un error al cargar los datos de la PokéAPI. Inténtalo de nuevo.');
      }
    } finally {
      setLoading(false);
    }
  }, [page, selectedType, debouncedSearch]);

  // Efecto que dispara la llamada cada vez que fetchData cambie
  useEffect(() => {
    const controller = new AbortController();
    fetchData(controller.signal);

    // Cleanup: cancela la petición pendiente si el componente se desmonta o cambian las dependencias
    return () => {
      controller.abort();
    };
  }, [fetchData]);

  const totalPages = Math.ceil(totalCount / PAGE_SIZE) || 1;

  const goToNextPage = () => {
    if (page < totalPages) setPage((prev) => prev + 1);
  };

  const goToPrevPage = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  const goToPage = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setPage(pageNumber);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return {
    pokemonList,
    loading,
    error,
    page,
    totalPages,
    totalCount,
    goToNextPage,
    goToPrevPage,
    goToPage,
    refetch: () => fetchData(new AbortController().signal)
  };
}
