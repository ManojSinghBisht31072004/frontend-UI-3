import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Droplets, HeartPulse, MapPin, Train, Utensils } from 'lucide-react';
import { STAGES } from '@/src/data/stages';
import { Stage } from '@/src/types/festival';

export function VenueMap() {
  const [selectedStage, setSelectedStage] = useState<Stage>(STAGES[0]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr] lg:items-stretch">
      {/* Stylized interactive SVG grounds map */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#12161C] p-4 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#9EA4B0]">
          <span className="font-medium text-[#F4F5F7]">Riverside Fields — Interactive Site Map (Sample)</span>
          <span>Tap any stage pin to inspect</span>
        </div>

        <svg
          viewBox="0 0 800 500"
          className="w-full h-auto rounded-xl bg-[#0D1014]"
          role="img"
          aria-label="Interactive stylized map of AFTERGLOW FESTIVAL grounds showing four stages, food village, entrance, and amenities"
        >
          {/* Subtle grid texture */}
          <defs>
            <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="800" height="500" fill="url(#mapGrid)" />

          {/* River bend silhouette */}
          <path
            d="M 0 110 C 160 60, 290 15, 480 40 C 640 60, 720 120, 800 95 L 800 0 L 0 0 Z"
            fill="#132230"
          />
          <text x="64" y="46" fill="#5D87AB" fontSize="13" fontWeight="600" letterSpacing="2">
            SAMPLE RIVER
          </text>

          {/* Festival meadow boundary */}
          <path
            d="M 75 160 Q 400 75 725 170 L 740 410 Q 400 460 70 400 Z"
            fill="#161C19"
            stroke="rgba(200,255,0,0.22)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />

          {/* Main walkways */}
          <path
            d="M 380 420 L 400 150 M 170 265 L 620 250 M 400 265 L 510 365 M 400 265 L 250 355"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Amenity markers */}
          <g transform="translate(380,432)">
            <rect x="-58" y="-16" width="116" height="32" rx="16" fill="#1F252E" stroke="rgba(255,255,255,0.2)" />
            <text x="0" y="5" textAnchor="middle" fill="#F4F5F7" fontSize="11" fontWeight="700">
              GATE A · SHUTTLE
            </text>
          </g>

          <g transform="translate(260,360)">
            <rect x="-52" y="-14" width="104" height="28" rx="14" fill="#1B212A" stroke="rgba(255,107,44,0.4)" />
            <text x="0" y="4" textAnchor="middle" fill="#FFD4BF" fontSize="10" fontWeight="600">
              FOOD VILLAGE
            </text>
          </g>

          <g transform="translate(390,320)">
            <circle r="14" fill="#1B212A" stroke="rgba(255,255,255,0.25)" />
            <text x="0" y="4" textAnchor="middle" fill="#F4F5F7" fontSize="11" fontWeight="700">
              H
            </text>
          </g>

          {/* Interactive Stage Pins */}
          {STAGES.map((stage) => {
            const cx = (stage.mapCoords.x / 100) * 800;
            const cy = (stage.mapCoords.y / 100) * 500;
            const isActive = selectedStage.id === stage.id;
            return (
              <g
                key={stage.id}
                transform={`translate(${cx}, ${cy})`}
                onClick={() => setSelectedStage(stage)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedStage(stage);
                  }
                }}
                aria-label={`Select ${stage.name}`}
              >
                <circle
                  r={isActive ? 42 : 30}
                  fill={stage.accentHex}
                  fillOpacity={isActive ? 0.2 : 0.1}
                  stroke={stage.accentHex}
                  strokeWidth={isActive ? 3 : 1.5}
                />
                <circle r={11} fill={stage.accentHex} />
                <text
                  y={isActive ? 58 : 48}
                  textAnchor="middle"
                  fill={isActive ? '#FFFFFF' : '#C7CCD6'}
                  fontSize={isActive ? 14 : 12}
                  fontWeight="700"
                >
                  {stage.shortName}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#9EA4B0]">
          <span className="inline-flex items-center gap-1.5">
            <Train className="h-3.5 w-3.5 text-[#C8FF00]" /> Gate A & Shuttle Drop
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Utensils className="h-3.5 w-3.5 text-[#FF6B2C]" /> Food Village
          </span>
          <span className="inline-flex items-center gap-1.5">
            <HeartPulse className="h-3.5 w-3.5 text-[#F4F5F7]" /> Medical / Welfare (H)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Droplets className="h-3.5 w-3.5 text-[#38BDF8]" /> Free Water Points
          </span>
        </div>
      </div>

      {/* Selected stage detail panel */}
      <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#171A20] p-6">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span
              className="text-xs font-bold tracking-wide"
              style={{ color: selectedStage.accentHex }}
            >
              Selected Stage
            </span>
            <span className="text-xs text-[#9EA4B0]">{selectedStage.capacityLabel}</span>
          </div>

          <h3 className="mt-2 font-display text-4xl font-extrabold leading-none text-[#F4F5F7]">
            {selectedStage.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#C7CCD6]">{selectedStage.description}</p>

          <dl className="mt-5 space-y-2 border-t border-white/8 pt-4 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-[#9EA4B0]">Vibe</dt>
              <dd className="text-right text-[#F4F5F7]">{selectedStage.vibe}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#9EA4B0]">Sound System</dt>
              <dd className="text-right text-[#F4F5F7]">{selectedStage.soundSystem}</dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap gap-2">
            {STAGES.map((stage) => (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedStage(stage)}
                className={`min-h-[38px] rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedStage.id === stage.id
                    ? 'bg-[#F4F5F7] text-[#0B0C0E]'
                    : 'border border-white/12 bg-[#111317] text-[#C7CCD6] hover:border-white/30'
                }`}
              >
                {stage.shortName}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 border-t border-white/8 pt-5 flex flex-col gap-3">
          <div className="flex items-start gap-2 text-xs text-[#9EA4B0]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
            <span>100 Meadowbank River Road, Sample Valley SV1 4AF (Placeholder address)</span>
          </div>
          <Link
            to={`/lineup?stage=${selectedStage.id}`}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#C8FF00] px-5 text-sm font-bold text-[#0B0C0E] hover:bg-[#D6FF3D] transition-colors"
          >
            <span>See {selectedStage.shortName} Set Times</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
