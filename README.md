# ⚡ PokeReact - Prácticas de React con PokéAPI

Una aplicación interactiva y educativa diseñada para comprender a fondo cómo funciona **React**, cómo se gestionan los estados, el ciclo de vida de los componentes, los efectos secundarios y el consumo de APIs en tiempo real con la **PokéAPI**.

---

## 🚀 Cómo Ejecutar el Proyecto

```bash
# Instalar dependencias (si aún no lo has hecho)
npm install

# Iniciar servidor de desarrollo en http://localhost:3000
npm run dev
```

---

## 🧠 Mapa de Conceptos de React en este Proyecto

| Concepto de React | Dónde encontrarlo en el código | Qué hace |
| :--- | :--- | :--- |
| **Componentes Funcionales & Props** | `src/components/PokemonCard.jsx`, `Navbar.jsx` | Modularización de la interfaz en piezas reutilizables que reciben datos por `props`. |
| **Manejo de Estado (`useState`)** | `src/App.jsx`, `src/components/PokemonModal.jsx` | Control de variables reactivas que provocan re-render cuando cambian (búsqueda, modal activo, shiny mode). |
| **Efectos Secundarios (`useEffect`)** | `src/hooks/usePokemonList.js`, `useDebounce.js` | Ejecución de código asíncrono (`fetch`), timers (`setTimeout`), y sincronización con APIs externas o eventos del DOM (`keydown`). |
| **Función de Limpieza (Cleanup)** | `src/hooks/usePokemonList.js` (`AbortController`), `useDebounce.js` (`clearTimeout`) | Cancelación de peticiones o timers pendientes al desmontar el componente o cambiar dependencias para evitar *memory leaks* y condiciones de carrera. |
| **Custom Hooks** | `src/hooks/usePokemonList.js`, `useFavorites.js`, `useDebounce.js` | Extracción y reutilización de lógica de negocio pura fuera de la capa visual. |
| **Persistencia (`localStorage`)** | `src/hooks/useFavorites.js` | Inicialización perezosa (*Lazy State*) y persistencia reactiva de los Pokémon favoritos. |
| **Renderizado Condicional** | `src/components/PokemonList.jsx` | Renderizado dinámico de Skeletons de carga, mensajes de error, estados vacíos y datos reales. |
| **Event Propagation (`stopPropagation`)** | `src/components/PokemonCard.jsx` | Evita que el clic en el botón de favoritos dispare el clic de la tarjeta completa. |

---

## 📁 Estructura del Proyecto

```
PokeReact/
├── index.html                  # Plantilla HTML con fuentes Outfit y Plus Jakarta Sans
├── package.json                # Dependencias (React 18, Lucide Icons, Canvas Confetti)
├── vite.config.js              # Configuración de Vite (puerto 3000)
└── src/
    ├── main.jsx                # createRoot(document.getElementById('root'))
    ├── App.jsx                 # Componente orquestador principal
    ├── index.css               # Sistema de diseño, Glassmorphism, animaciones y CSS Variables
    ├── api/
    │   └── pokeApi.js          # Métodos para consultar la PokéAPI con caché en memoria
    ├── hooks/
    │   ├── useDebounce.js      # Optimización de inputs de búsqueda
    │   ├── useFavorites.js     # Gestión y persistencia de favoritos
    │   └── usePokemonList.js   # Paginación, filtros y peticiones con AbortController
    ├── components/
    │   ├── Navbar.jsx          # Barra superior con badges reactivos
    │   ├── SearchAndFilter.jsx # Input controlado y chips de tipos elementales
    │   ├── PokemonCard.jsx     # Tarjeta individual con gradiente dinámico
    │   ├── PokemonList.jsx     # Grid con skeletons y control de estados
    │   ├── PokemonModal.jsx    # Modal de detalles con stats, shiny toggle y gritos
    │   ├── FavoritesDrawer.jsx # Panel lateral deslizante de favoritos
    │   ├── CompareModal.jsx    # Comparador frente a frente de 2 Pokémon
    │   └── Pagination.jsx      # Control numérico de páginas
    └── utils/
        └── typeColors.js       # Paleta de colores y estilos por tipo elemental
```