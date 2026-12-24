import React, { useState } from 'react';
import type { Warehouse } from '../types/inventory';

interface IndiaNetworkMapProps {
  warehouses: Warehouse[];
  compact?: boolean;
  onSelectWarehouse?: (wh: Warehouse) => void;
}

/**
 * Clean stylized SVG India warehouse network map showing all 16 stock points
 * with emerald indicators (amber/outlined for Planned Hyderabad).
 */
export const IndiaNetworkMap: React.FC<IndiaNetworkMapProps> = ({
  warehouses,
  compact = false,
  onSelectWarehouse,
}) => {
  const [hovered, setHovered] = useState<Warehouse | null>(null);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-[#F2F6F0] p-3">
      <svg
        viewBox="40 20 340 375"
        className={`mx-auto w-full ${compact ? 'max-h-[260px]' : 'max-h-[340px]'}`}
        role="img"
        aria-label="India warehouse network map showing 16 POLYTRACK stock points"
      >
        {/* Stylized geometric India silhouette */}
        <path
          d="M158 34 L179 38 L194 56 L190 74 L212 96 L236 122 L274 140 L318 152 L344 168 L354 190 L338 206 L316 196 L308 214 L318 232 L292 246 L272 260 L248 282 L222 308 L206 340 L188 378 L174 374 L158 340 L142 306 L124 268 L114 242 L84 226 L64 206 L74 188 L104 182 L116 154 L132 132 L130 98 L142 66 Z"
          fill="#E4ECE2"
          stroke="#C7D5C4"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Subtle network connection arcs */}
        <g stroke="#15966B" strokeOpacity="0.26" strokeWidth="1.2" strokeDasharray="3 4" fill="none">
          <path d="M118 205 Q128 240 137 268" />
          <path d="M118 205 Q145 170 162 148" />
          <path d="M118 205 Q145 212 170 214" />
          <path d="M137 268 Q170 258 204 248" />
          <path d="M137 268 Q166 286 196 304" />
          <path d="M170 214 Q236 218 302 222" />
          <path d="M74 202 Q96 204 118 205" />
        </g>

        {/* Warehouse markers */}
        {warehouses.map((wh) => {
          const isPlanned = wh.status === 'Planned';
          const isHovered = hovered?.id === wh.id;
          return (
            <g
              key={wh.id}
              transform={`translate(${wh.mapX}, ${wh.mapY})`}
              className="cursor-pointer"
              onMouseEnter={() => setHovered(wh)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onSelectWarehouse?.(wh)}
            >
              {isHovered && (
                <circle r="11" fill={isPlanned ? '#E9A34A' : '#15966B'} fillOpacity="0.22" />
              )}
              <circle
                r={isPlanned ? 5.5 : 5}
                fill={isPlanned ? '#E9A34A' : '#15966B'}
                stroke="#FFFFFF"
                strokeWidth="1.8"
              />
            </g>
          );
        })}

        {/* Key state labels */}
        <text x="86" y="190" fill="#4B5B53" fontSize="9.5" fontWeight="700" fontFamily="Manrope, sans-serif">
          Gujarat (8)
        </text>
        <text x="148" y="271" fill="#4B5B53" fontSize="9.5" fontWeight="700" fontFamily="Manrope, sans-serif">
          MH (4)
        </text>
        <text x="150" y="136" fill="#4B5B53" fontSize="8.5" fontWeight="600" fontFamily="Manrope, sans-serif">
          Rajasthan
        </text>
        <text x="275" y="210" fill="#4B5B53" fontSize="8.5" fontWeight="600" fontFamily="Manrope, sans-serif">
          WB
        </text>
        <text x="164" y="204" fill="#4B5B53" fontSize="8.5" fontWeight="600" fontFamily="Manrope, sans-serif">
          MP
        </text>
        <text x="206" y="309" fill="#9E6216" fontSize="8.5" fontWeight="700" fontFamily="Manrope, sans-serif">
          Hyderabad
        </text>
      </svg>

      {hovered ? (
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-[#E5EAE3] bg-white px-3 py-2 text-xs shadow-sm">
          <div className="min-w-0">
            <div className="truncate font-bold text-[#123C32]">{hovered.name}</div>
            <div className="text-[#78847D]">
              {hovered.city}, {hovered.state} · {hovered.status}
            </div>
          </div>
          <div className="shrink-0 text-right font-mono font-semibold text-[#15966B] tabular-nums">
            {hovered.utilizedMT.toLocaleString('en-IN')} / {hovered.capacityMT} MT
          </div>
        </div>
      ) : (
        <div className="mt-1 flex items-center justify-center gap-4 text-[11px] font-medium text-[#5F6C65]">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#15966B]" />
            15 Active Hubs
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E9A34A]" />
            1 Planned (Hyderabad)
          </span>
        </div>
      )}
    </div>
  );
};
