import React from "react";
import { TiStarFullOutline } from "react-icons/ti";

export default function RatingStars({
  rating = 4.9,
  max = 5,
  size = "md",
  showNumber = false,
  className = "",
}) {

  const iconSize = '16px';
  
  // clamp helper
  const clamp = (v:number, a = 0, b = 100) => Math.max(a, Math.min(b, v));

  // For accessibility text
  const ariaLabel = `Rating: ${rating} out of ${max}`;

  // Generate stars: compute fill percentage for each star (0..100)
  const fills = Array.from({ length: max }).map((_, i) => {
    const fill = clamp((rating - i) * 100, 0, 100);
    return fill;
  });

  return (
    <div
      className={`inline-flex items-center gap-2 ${className}`}
      role="img"
      aria-label={ariaLabel}
    >
    
      <div className="inline-flex items-center">
        {fills.map((fill, i) => (
          <IconStar
            key={i}
            fillPercent={fill}
            iconSize={iconSize} 
          />
        ))}
      </div>

      {showNumber && (
        <span className="text-sm font-medium text-slate-700">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}

// ------------------------------------------------------------------

function IconStar({ fillPercent = 100, iconSize = "24px" }) {
  // Custom color from your request
  const fillColor = "#F06000";

  
  return (
    <div
      className="relative inline-block"
      style={{ width: iconSize, height: iconSize }}
      aria-hidden
    >
      <div className="absolute inset-0 text-slate-300">
        <TiStarFullOutline size={iconSize} />
      </div>

    
      <div 
        className="absolute inset-0 overflow-hidden" 
        style={{ 
          width: `${fillPercent}%`,
          color: fillColor
        }}
      >
    
        <TiStarFullOutline size={iconSize} />
      </div>
    </div>
  );
}