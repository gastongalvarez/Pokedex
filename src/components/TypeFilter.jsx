import { TYPE_COLORS, TYPE_EMOJI } from "../data/typeChart";

const ALL_TYPES = Object.keys(TYPE_COLORS);

export default function TypeFilter({ selected, onToggle, onClear, mode, onModeChange }) {
  const count = selected.size;

  return (
    <div className="type-filter">
      <div className="type-filter-chips" role="group" aria-label="Filtrar por tipo">
        {ALL_TYPES.map((type) => {
          const active = selected.has(type);
          return (
            <button
              key={type}
              type="button"
              className={`type-chip ${active ? "active" : ""}`}
              style={{ "--chip-color": TYPE_COLORS[type] }}
              onClick={() => onToggle(type)}
              aria-pressed={active}
            >
              {TYPE_EMOJI[type]} {type}
            </button>
          );
        })}
      </div>

      {count > 0 && (
        <div className="type-filter-actions">
          {count > 1 && (
            <button
              type="button"
              className="type-mode-btn"
              onClick={() => onModeChange(mode === "all" ? "any" : "all")}
              title="Cambiar cómo se combinan los tipos"
            >
              {mode === "all" ? "Todos los tipos" : "Cualquier tipo"}
            </button>
          )}
          <button type="button" className="type-clear-btn" onClick={onClear}>
            ✕ Limpiar
          </button>
        </div>
      )}
    </div>
  );
}