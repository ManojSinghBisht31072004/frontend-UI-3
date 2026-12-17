import { ServiceItem } from '@/types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'kitchen-renovation',
    slug: 'kitchen-renovation',
    title: 'Kitchen Renovation',
    shortTitle: 'Kitchen Renovation',
    image: '/images/service-kitchen.png',
    imageAlt: 'Custom modern kitchen with white oak cabinetry and marble waterfall island',
    icon: 'kitchen',
    summary:
      'Custom cabinetry, stone countertops, architectural lighting, and open-concept structural remodeling tailored to daily life.',
    overview:
      'Your kitchen anchors the rhythm of your home. We manage every stage from structural wall removal and layout planning to custom millwork installation, stone fabrication, plumbing, and layered architectural lighting.',
    typicalTimeline: '6–10 weeks (project dependent)',
    deliverables: [
      'Layout optimization and load-bearing beam modifications',
      'Custom or semi-custom wood and painted cabinetry',
      'Quartz, marble, and porcelain waterfall islands',
      'Under-cabinet task lighting and statement pendant wiring',
      'Backsplash masonry, range hood ventilation, and appliance integration',
    ],
    materials: [
      'Rift-cut white oak & walnut veneers',
      'Honed quartz & natural stone slabs',
      'Brushed brass & matte black architectural hardware',
      'Engineered wide-plank hardwood or large-format tile',
    ],
    processSteps: [
      {
        step: '01. Consultation & Measure',
        detail: 'On-site spatial assessment, plumbing/electrical review, and lifestyle goals.',
      },
      {
        step: '02. Millwork & Finish Selection',
        detail: 'Cabinetry elevations, countertop slab selection, and lighting placement.',
      },
      {
        step: '03. Precision Build',
        detail: 'Protected job site, rough-ins, drywall finishing, cabinetry, and stone templating.',
      },
      {
        step: '04. Final Walkthrough',
        detail: 'Fixture commissioning, hardware alignment, and detailed project handover.',
      },
    ],
  },
  {
    id: 'bathroom-renovation',
    slug: 'bathroom-renovation',
    title: 'Bathroom Renovation',
    shortTitle: 'Bathroom Renovation',
    image: '/images/service-bathroom.png',
    imageAlt: 'Luxury walk-in glass shower bathroom with warm marble tiles and floating walnut vanity',
    icon: 'bathroom',
    summary:
      'Spa-inspired primary ensuites, curbless glass showers, heated stone floors, and custom floating vanities.',
    overview:
      'We build calm, durable bathrooms engineered for Ontario humidity and long-term waterproofing. From primary ensuites to powder rooms, every wet area receives sealed membrane protection and clean tile geometry.',
    typicalTimeline: '4–6 weeks (project dependent)',
    deliverables: [
      'Curbless and frameless glass walk-in showers',
      'Schluter-style waterproofing membranes and linear drains',
      'Electric radiant in-floor heating systems',
      'Custom floating wood vanities and backlit mirrors',
      'Freestanding soaking tubs and concealed shower valves',
    ],
    materials: [
      'Porcelain slab & honed limestone-look tile',
      'Walnut & white oak moisture-sealed millwork',
      'Tempered 10mm low-iron shower glass',
      'Thermostatic brushed brass & nickel fixtures',
    ],
    processSteps: [
      {
        step: '01. Layout & Plumbing Audit',
        detail: 'Assess drain locations, ventilation capacity, and fixture clearances.',
      },
      {
        step: '02. Waterproofing & Subfloor',
        detail: 'Level substrates, install radiant heating mats, and complete flood-tested waterproofing.',
      },
      {
        step: '03. Tile & Millwork',
        detail: 'Precision mitered edges, recessed niches, vanity mounting, and stone tops.',
      },
      {
        step: '04. Glass & Fixtures',
        detail: 'Custom shower glazing, plumbing trim, mirrors, and final sealing.',
      },
    ],
  },
  {
    id: 'basement-finishing',
    slug: 'basement-finishing',
    title: 'Basement Finishing',
    shortTitle: 'Basement Finishing',
    image: '/images/service-basement.png',
    imageAlt: 'Finished basement family lounge with wood ceiling beams, built-in oak cabinetry, and fireplace',
    icon: 'basement',
    summary:
      'Bright, comfortable lower-level living rooms, custom media walls, guest suites, and legal secondary units.',
    overview:
      'Transform underused square footage into warm, livable architecture. We focus on moisture-managed subfloors, acoustic ceiling insulation, egress compliance, custom built-ins, and balanced recessed lighting.',
    typicalTimeline: '6–9 weeks (project dependent)',
    deliverables: [
      'Insulated subfloor systems and vapour-barrier framing',
      'Custom media walls, electric or gas fireplaces, and built-in storage',
      'Full lower-level bathrooms, wet bars, or kitchenettes',
      'Acoustic ceiling insulation and pot-light zoning',
      'Code-compliant egress windows and fire-separation assemblies',
    ],
    materials: [
      'Thermal subfloor panels & mineral wool insulation',
      'Luxury vinyl plank, engineered wood, or plush carpet',
      'White oak built-in shelving & architectural ceiling beams',
      'Warm 3000K dimmable LED recessed lighting',
    ],
    processSteps: [
      {
        step: '01. Moisture & Code Check',
        detail: 'Inspect foundation walls, ceiling heights, mechanical runs, and permit requirements.',
      },
      {
        step: '02. Framing & Mechanicals',
        detail: 'Frame living zones, upgrade HVAC/electrical distribution, and insulate.',
      },
      {
        step: '03. Finishes & Millwork',
        detail: 'Drywall, trim carpentry, built-in cabinetry, flooring, and bathroom tile.',
      },
      {
        step: '04. Lighting & Handover',
        detail: 'Trim out fixtures, test smoke/CO interconnectivity, and complete walkthrough.',
      },
    ],
  },
  {
    id: 'flooring-installation',
    slug: 'flooring-installation',
    title: 'Flooring Installation',
    shortTitle: 'Flooring Installation',
    image: '/images/service-flooring.jpg',
    imageAlt: 'Bright living space with newly installed wide-plank European white oak hardwood flooring',
    icon: 'flooring',
    summary:
      'Precision installation of engineered hardwood, solid oak, luxury vinyl plank, porcelain tile, and custom stair treads.',
    overview:
      'Seamless flooring unifies an entire main floor. We prepare subfloors thoroughly—eliminating squeaks and leveling transitions—before installing wide-plank hardwood, porcelain tile, and matching flush stair nosings.',
    typicalTimeline: '1–3 weeks (project dependent)',
    deliverables: [
      'Subfloor leveling, screw-down reinforcement, and acoustic underlayment',
      'Wide-plank engineered and solid hardwood installation',
      'Large-format porcelain tile for foyers, mudrooms, and kitchens',
      'Custom-stained stair treads, risers, and flush transitions',
      'Baseboard, shoe moulding, and door casing upgrades',
    ],
    materials: [
      'European white oak & Canadian maple hardwood',
      'Waterproof rigid-core luxury vinyl plank',
      'Rectified porcelain & natural stone tiles',
      'Low-VOC adhesives and matte urethane finishes',
    ],
    processSteps: [
      {
        step: '01. Moisture & Subfloor Prep',
        detail: 'Check moisture levels, acclimate wood planks, and flatten subfloor spans.',
      },
      {
        step: '02. Layout & Alignment',
        detail: 'Establish straight sightlines through hallways and open-plan rooms.',
      },
      {
        step: '03. Precision Installation',
        detail: 'Nail, glue-assist, or float planks with tight expansion tolerances.',
      },
      {
        step: '04. Trim & Transitions',
        detail: 'Install flush vents, baseboards, and stair nosings for a seamless finish.',
      },
    ],
  },
  {
    id: 'decks-outdoor-living',
    slug: 'decks-outdoor-living',
    title: 'Decks & Outdoor Living',
    shortTitle: 'Decks & Outdoor Living',
    image: '/images/service-decks.jpg',
    imageAlt: 'Custom backyard cedar pergola and composite deck with cushioned outdoor lounge seating',
    icon: 'deck',
    summary:
      'Custom cedar and composite decks, architectural pergolas, privacy screens, and four-season backyard living spaces.',
    overview:
      'Designed for Niagara summers and Canadian freeze-thaw cycles, our outdoor structures combine deep helical or concrete footings with hidden-fastener decking, timber pergolas, and integrated step lighting.',
    typicalTimeline: '2–5 weeks (project dependent)',
    deliverables: [
      'Multi-level composite and Western Red Cedar decks',
      'Timber pergolas, covered porches, and privacy louvers',
      'Aluminum, cable, and tempered-glass railing systems',
      'Low-voltage LED riser and post-cap lighting',
      'Interlock stone landings and backyard seating zones',
    ],
    materials: [
      'Capped composite & PVC low-maintenance decking',
      'Kiln-dried Western Red Cedar framing & accents',
      'Powder-coated architectural aluminum railings',
      'Frost-protected concrete piers & stainless fasteners',
    ],
    processSteps: [
      {
        step: '01. Site Survey & Footings',
        detail: 'Verify property setbacks, grading, and frost-depth pier placement.',
      },
      {
        step: '02. Structural Framing',
        detail: 'Build pressure-treated ledger and beam framing with joist-tape protection.',
      },
      {
        step: '03. Decking & Pergola',
        detail: 'Install picture-frame deck boards, cedar overhead beams, and stairs.',
      },
      {
        step: '04. Railings & Lighting',
        detail: 'Mount code-compliant railings, wire low-voltage lighting, and clean the yard.',
      },
    ],
  },
  {
    id: 'exterior-renovation',
    slug: 'exterior-renovation',
    title: 'Exterior Renovation',
    shortTitle: 'Exterior Renovation',
    image: '/images/service-exterior.jpg',
    imageAlt: 'Renovated modern Canadian home exterior with charcoal board-and-batten siding and stone accents',
    icon: 'exterior',
    summary:
      'Modern siding upgrades, stone masonry accents, black-framed windows, soffit lighting, and curb-appeal transformations.',
    overview:
      'Refresh your home’s architectural presence while improving thermal envelope performance. We coordinate siding, fascia, soffits, entry doors, masonry skirts, and exterior lighting into one cohesive facade.',
    typicalTimeline: '3–7 weeks (project dependent)',
    deliverables: [
      'Board-and-batten, James Hardie fibre-cement, and engineered wood siding',
      'Natural and cultured stone veneer facade accents',
      'Energy-efficient window and architectural entry door replacements',
      'Soffit, fascia, eavestrough, and recessed exterior pot lighting',
      'Front porch rebuilds, stone steps, and walkway coordination',
    ],
    materials: [
      'Fibre-cement & architectural metal siding',
      'Natural limestone & ledger stone veneer',
      'Triple-pane black-framed vinyl or aluminum-clad windows',
      'Cedar soffit accents and warm exterior architectural sconces',
    ],
    processSteps: [
      {
        step: '01. Facade Design & Envelope',
        detail: 'Evaluate sheathing, weather barriers, and architectural material balance.',
      },
      {
        step: '02. Weatherproofing & Windows',
        detail: 'Upgrade housewrap, flashing details, and exterior window/door frames.',
      },
      {
        step: '03. Cladding & Masonry',
        detail: 'Install vertical siding, stone skirts, and custom trim profiles.',
      },
      {
        step: '04. Soffit Lighting & Finish',
        detail: 'Complete eaves, architectural lighting, and final site cleanup.',
      },
    ],
  },
];
