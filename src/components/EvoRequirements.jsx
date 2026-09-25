import { useState } from "react";
import evoRequirements from "../data/evoRequirements.json";

// Prettify the pokemon name from slug: "pikachu-alola" → "Pikachu Alola"
function formatName(slug) {
  return slug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
}

// Parse desc string into an icon + clean label
// Examples: "level 16+", "use Thunder Stone", "friendship 160+", "trade"
function parseDesc(desc) {
  if (!desc) return { icon: "❓", label: desc };
  const d = desc.toLowerCase();

  if (d.startsWith("level"))        return { icon: "⬆️", label: desc };
  if (d.startsWith("friendship"))   return { icon: "💛", label: desc };
  if (d.startsWith("trade"))        return { icon: "🔄", label: desc };
  if (d.includes("stone"))          return { icon: "💎", label: desc };
  if (d.includes("biome"))          return { icon: "🌍", label: desc };
  if (d.includes("time") || d.includes("day") || d.includes("night")) return { icon: "🕐", label: desc };
  if (d.includes("move") || d.includes("×")) return { icon: "⚡", label: desc };
  if (d.includes("gender"))         return { icon: "♀️", label: desc };
  if (d.includes("item") || d.includes("hold") || d.includes("holding")) return { icon: "🎒", label: desc };
  return { icon: "✨", label: desc };
}

export default function EvoRequirements({ pokemon }) {
  const [show, setShow] = useState(false);

  const evolutions = evoRequirements[pokemon.id];
  if (!evolutions || evolutions.length === 0) return null;

  return (
    <div
      className="evo-req-wrap"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      <button className="evo-req-btn" aria-label="Ver requisitos de evolución">
        ?
      </button>

      {show && (
        <div className="evo-req-tooltip">
          <div className="evo-req-title">Evoluciona a</div>
          {evolutions.map((evo, i) => {
            const { icon, label } = parseDesc(evo.desc);
            return (
              <div key={i} className="evo-req-row">
                <span className="evo-req-to">{formatName(evo.to)}</span>
                <span className="evo-req-desc">
                  <span className="evo-req-icon">{icon}</span>
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
