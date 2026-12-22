export interface MaterialChapterData {
  id: 'rcb' | 'steel' | 'crumb' | 'steel-shots' | 'oil';
  index: string;
  shortCode: string;
  name: string;
  supportingLine: string;
  description: string;
  characteristics: string[];
  applications: string[];
  standardsNote: string;
  tdsPlaceholder: string;
}

export interface ProcessStage {
  index: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  verifiedDetail: string;
}

export const FINSTER_COMPANY = {
  brandName: 'Finster Carbon',
  legalName: 'M/s. Finster Black Pvt. Ltd.',
  heroHeadline: 'BLACK. REBORN.',
  heroSubheadline: 'Engineering a More Circular Future.',
  heroCopy:
    'Transforming end-of-life tyres into valuable industrial materials through advanced recovery and transformation.',
  mission:
    'Pioneering the future of sustainable materials through advanced engineering and supporting a closed-loop circular economy for end-of-life tyres.',
  vision:
    'Striving to become a trusted global partner delivering consistent, engineered secondary raw materials while maintaining a zero-waste philosophy.',
  plantAddress:
    'M/s. Finster Black Pvt. Ltd., New Era Warehousing and Industrial Complex, Village Vanivali / Lohop, Tal-Khalapur, Dist-Raigad (Patalganga), Maharashtra, India',
  corporateAddress:
    'New Era Mills Compound, Mogul Lane, Matunga West, Mumbai – 400016, Maharashtra, India',
  phone: '+91 9967517738',
  email: 'bp@finstercarbon.com',
  salesEmail: 'sales@finstercarbon.com',
  certification: 'ISO 9001:2015 Certified Quality Management System',
  verifiedMetrics: [
    {
      value: '~15M',
      label: 'End-of-life waste tyres processed annually',
      verified: true,
    },
    {
      value: '36,000 MT',
      label: 'Annual Tire Pyrolysis Oil production capacity',
      verified: true,
    },
    {
      value: 'Up to 85%',
      label: 'GHG / CO₂ emission reduction vs. virgin carbon black',
      verified: true,
    },
    {
      value: '850 °C',
      label: 'Thermal oxidizer operating temperature for VOC destruction',
      verified: true,
    },
  ],
  sustainabilityPillars: [
    {
      code: '01',
      title: 'Zero-Waste Closed Loop',
      detail:
        'Every recovered fraction from end-of-life tyres — rCB, Tire Pyrolysis Oil, Steel, Crumb Rubber, and Syngas — is channeled into productive industrial reuse with zero waste sent to landfill.',
    },
    {
      code: '02',
      title: 'Self-Sustaining Syngas & Solar Energy',
      detail:
        'Pyrolysis reactors are fired internally using syngas generated during thermal decomposition, reducing external fuel demand alongside partial on-site solar energy integration.',
    },
    {
      code: '03',
      title: 'Thermal Oxidizer Emission Control',
      detail:
        'Facilities employ high-temperature thermal oxidizers operating at approximately 850 °C to neutralize volatile organic compounds (VOCs) and meet stringent air-quality regulations.',
    },
    {
      code: '04',
      title: 'Reduced Virgin Resource Dependency',
      detail:
        'Replacing or blending petroleum-based virgin carbon black and fossil fuels delivers up to an 85% reduction in greenhouse gas emissions compared to conventional virgin production.',
    },
  ],
} as const;

export const MATERIAL_CHAPTERS: MaterialChapterData[] = [
  {
    id: 'rcb',
    index: '01',
    shortCode: '01 / rCB',
    name: 'RECOVERED CARBON BLACK',
    supportingLine: 'Giving recovered carbon materials a new purpose in industrial applications.',
    description:
      'A sustainable, semi-reinforcing filler recovered from tyre pyrolysis and engineered to replace or blend with virgin petroleum-based carbon black—maintaining tensile strength, abrasion resistance, and dispersion while cutting carbon emissions by up to 85%.',
    characteristics: [
      'Consistent particle size distribution and dispersion performance',
      'Evaluated against ASTM D 2414, D 1510, D 1513, and D 1514 test methods',
      'Available in tailored powder/fluff and bead forms (incl. P330 / N-series & masterbatch grades)',
    ],
    applications: [
      'New tyre manufacturing & technical rubber compounds',
      'Conveyor belts, seals, gaskets & molded rubber goods',
      'Plastics & black masterbatch compounding',
      'Industrial paints, protective coatings & printing inks',
    ],
    standardsNote: 'ISO 9001:2015 certified quality management · ASTM testing protocols.',
    tdsPlaceholder: '[Grade-specific DBP, N₂SA & Iodine TDS values provided upon enquiry]',
  },
  {
    id: 'steel',
    index: '02',
    shortCode: '02 / STEEL',
    name: 'RECOVERED STEEL',
    supportingLine: 'Recovering valuable metal resources from end-of-life tyres.',
    description:
      'High-grade steel wire extracted cleanly from the structural bead and belt reinforcement of scrap tyres during mechanical processing and separation—diverted directly back into metallurgical recycling loops.',
    characteristics: [
      'Recovered from high-tensile tyre bead wire and radial belt cord structures',
      'Separated cleanly to preserve metallurgical purity for remelting',
      'Completes Finster Carbon’s zero-landfill closed-loop recovery architecture',
    ],
    applications: [
      'Secondary metallurgical feedstock for electric arc & induction steel mills',
      'Foundry remelting & structural steel re-rolling streams',
      'Closed-loop industrial metal reclamation programs',
    ],
    standardsNote: 'Direct metallurgical reclamation stream.',
    tdsPlaceholder: '[Baled / loose scrap wire specification & dispatch format upon request]',
  },
  {
    id: 'crumb',
    index: '03',
    shortCode: '03 / CRUMB RUBBER',
    name: 'CRUMB RUBBER',
    supportingLine: 'Turning recovered rubber into versatile materials for new applications.',
    description:
      'Finely processed vulcanized rubber granules produced through mechanical grinding and precision classification of end-of-life tyres, delivering durable elastic performance across infrastructure and industrial manufacturing.',
    characteristics: [
      'Cleanly granulated from sorted end-of-life tyre elastomers',
      'Free from recovered steel and textile contaminants after mechanical separation',
      'Versatile particle sizing suited for compounding, molding, and surfacing',
    ],
    applications: [
      'Rubber-modified asphalt & road infrastructure binders',
      'Molded industrial rubber goods, mats & vibration-damping pads',
      'Athletic turfs, running tracks & safety playground surfacing',
      'Compounded elastomer products & polymer blends',
    ],
    standardsNote: 'Consistent mechanical sizing under ISO 9001:2015 oversight.',
    tdsPlaceholder: '[Mesh size distribution & moisture specification sheet upon request]',
  },
  {
    id: 'steel-shots',
    index: '04',
    shortCode: '04 / STEEL SHOTS',
    name: 'STEEL SHOTS',
    supportingLine: 'Precision spherical metallic media for industrial surface engineering.',
    description:
      'High-density spherical steel shot media engineered for uniform kinetic impact in heavy-duty industrial blasting, descaling, cleaning, and metallic surface preparation.',
    characteristics: [
      'Uniform spherical geometry for repeatable surface profile control',
      'High impact resilience for multi-cycle industrial blasting systems',
      'Consistent particle sizing for automated airless and pneumatic blast equipment',
    ],
    applications: [
      'Surface cleaning & mill-scale descaling of structural steel',
      'Foundry casting & forging surface preparation',
      'Industrial shot blasting & mechanical surface peening',
      'Pre-coating preparation for pipes, plates & heavy fabrication',
    ],
    standardsNote: 'Uniform spherical classification.',
    tdsPlaceholder: '[Product specification, shot size range & hardness TDS pending approval]',
  },
  {
    id: 'oil',
    index: '05',
    shortCode: '05 / OIL',
    name: 'TIRE PYROLYSIS OIL',
    supportingLine: 'From discarded rubber to valuable liquid resources.',
    description:
      'A high-energy liquid fuel derived from the oxygen-free thermal decomposition (pyrolysis) of end-of-life scrap tyres. Engineered as a cost-effective, sustainable alternative to conventional petroleum-based fossil fuels.',
    characteristics: [
      'High-calorific liquid hydrocarbon fuel for continuous industrial heating',
      'Derived via controlled oxygen-free pyrolysis with zero-waste integration',
      'Reduces reliance on virgin fossil fuels across heavy thermal processes',
    ],
    applications: [
      'Industrial furnaces & high-temperature heating systems',
      'Industrial boilers & thermic fluid heaters',
      'Refinery & petrochemical co-processing feedstocks',
      'Carbon black manufacturing feedstock',
      'Marine fuel & heavy manufacturing plants (cement, steel re-rolling, kilns)',
    ],
    standardsNote: 'ISO 9001:2015 controlled production process.',
    tdsPlaceholder: '[Technical Data Sheet — Flash point, viscosity & calorific values available upon request]',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: '01',
    code: 'COLLECTION',
    title: 'TYRE COLLECTION',
    subtitle: 'Inbound Fleet & Sourcing',
    description:
      'A dedicated collection fleet gathers end-of-life scrap tyres from regional and industrial channels, diverting roughly 15 million tyres annually away from open dumping and landfills.',
    verifiedDetail: 'Dedicated fleet logistics · ~15M scrap tyres/year scale',
  },
  {
    index: '02',
    code: 'SORTING',
    title: 'TYRE SORTING',
    subtitle: 'Inspection & Mechanical Preparation',
    description:
      'Incoming tyres are systematically inspected, sorted by casing structure, and prepared for either mechanical granulation or thermal pyrolysis recovery lines.',
    verifiedDetail: 'Systematic classification & primary mechanical de-beading',
  },
  {
    index: '03',
    code: 'RECOVERY',
    title: 'MATERIAL RECOVERY',
    subtitle: 'Oxygen-Free Pyrolysis & Grinding',
    description:
      'Inside oxygen-free thermal reactors, rubber polymers decompose cleanly without combustion. Internally captured syngas self-fires the reactors while 850 °C thermal oxidizers destroy VOCs.',
    verifiedDetail: 'Syngas self-fired reactors · 850 °C thermal oxidizers · Solar assist',
  },
  {
    index: '04',
    code: 'SEPARATION',
    title: 'PRODUCT SEPARATION',
    subtitle: 'Four-Stream Isolation & Refining',
    description:
      'Condensation, magnetic extraction, and precision milling separate the output into Tire Pyrolysis Oil, Recovered Carbon Black, Recovered Steel wire, and classified Crumb Rubber.',
    verifiedDetail: 'Zero-waste separation · ISO 9001:2015 quality checkpoints',
  },
  {
    index: '05',
    code: 'APPLICATIONS',
    title: 'INDUSTRIAL APPLICATIONS',
    subtitle: 'Re-entry Into Global Supply Chains',
    description:
      'Every recovered fraction returns to industry—reinforcing tyres and polymers, fueling high-heat furnaces, feeding steel mills, and surfacing modern infrastructure.',
    verifiedDetail: 'Rubber · Energy · Metallurgy · Coatings · Infrastructure',
  },
];

export const INDUSTRIAL_SECTORS = [
  {
    index: '01',
    sector: 'Tyre & Technical Rubber Manufacturing',
    materials: ['Recovered Carbon Black', 'Crumb Rubber'],
    summary:
      'Reinforcing filler and elastomer compounding for new tyres, conveyor belts, seals, hoses, and molded industrial rubber components requiring tensile strength and abrasion resistance.',
  },
  {
    index: '02',
    sector: 'Industrial Thermal Energy & Petrochemicals',
    materials: ['Tire Pyrolysis Oil'],
    summary:
      'High-calorific liquid fuel and hydrocarbon feedstock serving industrial furnaces, boilers, thermic fluid heaters, cement kilns, marine applications, and refinery blending.',
  },
  {
    index: '03',
    sector: 'Plastics, Masterbatch, Paints & Inks',
    materials: ['Recovered Carbon Black'],
    summary:
      'Consistent pigment strength, UV stabilization, and black masterbatch dispersion for polymer processors, industrial coatings, and printing ink formulations.',
  },
  {
    index: '04',
    sector: 'Metallurgy, Steel Mills & Infrastructure',
    materials: ['Recovered Steel', 'Crumb Rubber'],
    summary:
      'Extracted high-tensile tyre wire returned to steel mills for remelting alongside granulated crumb rubber engineered for modified asphalt, athletic turf, and safety surfaces.',
  },
];
