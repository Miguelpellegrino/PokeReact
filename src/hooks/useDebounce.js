import { useState, useEffect } from 'react';

/**
 * ============================================================================
 * CUSTOM HOOK: useDebounce
 * ============================================================================
 * 
 * ¿Para qué sirve?
 * Retrasa la actualización de un valor hasta que el usuario haya dejado de escribir
 * durante un tiempo determinado (delay). 
 * 
 * ¿Por qué es crucial en React con APIs?
 * Si el usuario escribe "Pikachu", sin debounce haríamos 7 peticiones a la PokéAPI 
 * ('P', 'Pi', 'Pik', 'Pika'...). Con debounce, esperamos a que termine de teclear 
 * y hacemos una sola petición.
 * 
 * Conceptos clave de React utilizados:
 * 1. `useState`: Para almacenar el valor diferido (debouncedValue).
 * 2. `useEffect`: Para programar un temporizador (setTimeout) cada vez que el valor cambia.
 * 3. **Función de Limpieza (Cleanup)**: El `return () => clearTimeout(handler)` cancela el timer
 *    anterior si el usuario presiona otra tecla antes de que transcurra el tiempo `delay`.
 * 
 * @param {any} value - El valor reactivo a retrasar (ej. string de búsqueda)
 * @param {number} delay - Tiempo en milisegundos a esperar (ej. 400ms)
 * @returns {any} El valor diferido
 */
export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // 1. Programamos la actualización del estado tras 'delay' ms
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // 2. FUNCIÓN DE LIMPIEZA (Cleanup function de useEffect):
    // Se ejecuta automáticamente si 'value' cambia de nuevo o si el componente se desmonta.
    // Esto previene memory leaks y actualizaciones innecesarias.
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // Solo se vuelve a ejecutar si 'value' o 'delay' cambian

  return debouncedValue;
}
