import { CropInfo } from '../types';

export const CROPS_DATA: CropInfo[] = [
  {
    id: 'wheat',
    name: {
      en: 'Wheat (Winter & Spring)',
      uz: "Bug'doy (Kuzgi va Bahorgi)",
      ru: 'Пшеница (Озимая и Яровая)',
      tr: 'Buğday',
      ar: 'القمح (الشتوي والربيعي)',
      es: 'Trigo',
      de: 'Weizen',
      fr: 'Blé',
    },
    category: 'cereal',
    icon: '🌾',
    imageUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80',
    seasons: {
      planting: 'Autumn (Oct-Nov) or Early Spring (Mar-Apr)',
      harvest: 'Early Summer (June-July)',
      durationDays: 180,
    },
    climate: {
      idealTemp: '15°C – 24°C',
      minTemp: 4,
      maxTemp: 32,
      sunlight: 'Full Sun (6-8 hrs/day)',
      frostTolerance: 'Hardy',
    },
    soil: {
      idealPh: '6.0 – 7.5',
      preferredTexture: 'Loam, Clay Loam, Silt Loam',
      drainage: 'Well-drained with high water-holding capacity',
      salinityTolerance: 'Moderate',
    },
    irrigation: {
      waterNeedMm: '450 – 650 mm/season',
      criticalStages: ['Crown root initiation', 'Tillering', 'Booting / Flowering', 'Grain milky stage'],
      preferredSystem: 'Sprinkler or controlled basin irrigation',
    },
    nutrition: {
      nRate: '120 – 180 kg N/ha (Split application: 30% basal, 40% tillering, 30% heading)',
      pRate: '60 – 90 kg P2O5/ha (100% basal pre-planting)',
      kRate: '40 – 80 kg K2O/ha (Basal)',
      microNutrients: ['Zinc (Zn)', 'Copper (Cu)', 'Manganese (Mn)'],
    },
    diseases: [
      {
        name: 'Stripe / Yellow Rust (Puccinia striiformis)',
        symptoms: 'Yellow-orange pustules in linear stripes along leaf veins.',
        prevention: 'Resistant cultivars, crop rotation, seed treatment with biological Trichoderma, avoid excessive dense nitrogen.',
      },
      {
        name: 'Fusarium Head Blight',
        symptoms: 'Bleached spikelets on head, pinkish fungal growth in moist conditions.',
        prevention: 'Do not plant directly after maize, clean harvest residue, biological Bacillus subtilis foliar spray.',
      },
    ],
    pests: [
      {
        name: 'Sunn Pest (Eurygaster integriceps)',
        control: 'Release of egg parasitoid wasps (Trissolcus spp.), neem extract, trap crops.',
      },
      {
        name: 'Cereal Aphids',
        control: 'Encourage ladybird beetles, lacewings, early planting, bio-insecticides.',
      },
    ],
    harvesting: {
      indicators: 'Grain moisture reaches 12-14%, stems turn golden-yellow, kernels crack cleanly under thumbnail test.',
      handling: 'Store in dry aerated silos under 13% moisture to prevent aflatoxin development.',
      expectedYieldTonHa: '4.5 – 8.0 ton/ha',
    },
    regionalAdaptation: {
      centralAsia: 'Key winter crop; ensure autumn germination irrigation and spring nitrogen feeding during tillering.',
      mediterranean: 'Requires moisture conservation; early autumn sowing takes advantage of winter rainfall.',
      europe: 'High-yielding winter varieties; monitor septoria leaf blotch during moist springs.',
    },
  },
  {
    id: 'cotton',
    name: {
      en: 'Cotton',
      uz: "G'o'za (Paxta)",
      ru: 'Хлопчатник',
      tr: 'Pamuk',
      ar: 'القطن',
      es: 'Algodón',
      de: 'Baumwolle',
      fr: 'Coton',
    },
    category: 'fiber',
    icon: '🌱',
    imageUrl: 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?auto=format&fit=crop&w=800&q=80',
    seasons: {
      planting: 'Spring (April – May)',
      harvest: 'Autumn (September – November)',
      durationDays: 140,
    },
    climate: {
      idealTemp: '25°C – 35°C',
      minTemp: 15,
      maxTemp: 40,
      sunlight: 'High intensity sunlight (>8 hrs/day)',
      frostTolerance: 'Sensitive',
    },
    soil: {
      idealPh: '6.5 – 8.0',
      preferredTexture: 'Deep Loam, Alluvial Sandy Loam',
      drainage: 'Permeable, deep rooting zone (>1.5 m)',
      salinityTolerance: 'Moderate',
    },
    irrigation: {
      waterNeedMm: '700 – 1000 mm/season',
      criticalStages: ['Squaring (bud formation)', 'Peak flowering', 'Boll development'],
      preferredSystem: 'Subsurface drip irrigation (saves up to 45% water compared to furrow)',
    },
    nutrition: {
      nRate: '150 – 220 kg N/ha (Split in 3 doses: squaring, first flower, peak flowering)',
      pRate: '80 – 120 kg P2O5/ha (Deep tillage application)',
      kRate: '60 – 100 kg K2O/ha (Crucial for fiber elongation and drought resistance)',
      microNutrients: ['Boron (B for flower retention)', 'Zinc (Zn)', 'Magnesium (Mg)'],
    },
    diseases: [
      {
        name: 'Verticillium Wilt (Verticillium dahliae)',
        symptoms: 'Tiger-stripe yellowing between leaf veins, vascular browning in stem xylem.',
        prevention: 'Long crop rotation with alfalfa or corn, soil solarization, organic compost addition, tolerant varieties.',
      },
      {
        name: 'Bacterial Blight (Xanthomonas citri pv. malvacearum)',
        symptoms: 'Angular water-soaked leaf spots bordered by veinlets.',
        prevention: 'Certified acid-delinted seed, copper oxychloride foliar spray if threshold reached.',
      },
    ],
    pests: [
      {
        name: 'Cotton Bollworm (Helicoverpa armigera)',
        control: 'Pheromone traps, release of Trichogramma wasps, Bacillus thuringiensis (Bt) bio-spray.',
      },
      {
        name: 'Spider Mites (Tetranychus urticae)',
        control: 'Sulfur dust, phytoseiid predatory mites, avoid roadside dust drift.',
      },
    ],
    harvesting: {
      indicators: '65-70% bolls fully open, defoliation completed, moisture <10%.',
      handling: 'Harvest in dry morning after dew evaporates to prevent lint discoloration.',
      expectedYieldTonHa: '3.0 – 5.5 ton/ha (Raw seed cotton)',
    },
    regionalAdaptation: {
      centralAsia: 'Major industrial crop; drip irrigation and laser land leveling drastically counter salinity.',
      northAmerica: 'Mechanized harvest with defoliants; strict IPM scouting for boll weevil.',
      middleEast: 'Requires thermal stress management and saline leach cycles in winter.',
    },
  },
  {
    id: 'rice',
    name: {
      en: 'Rice (Paddy & Aerobic)',
      uz: 'Sholi (Guruch)',
      ru: 'Рис',
      tr: 'Pirinç / Çeltik',
      ar: 'الأرز',
      es: 'Arroz',
      de: 'Reis',
      fr: 'Riz',
    },
    category: 'grain',
    icon: '🌾',
    imageUrl: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=800&q=80',
    seasons: {
      planting: 'Late Spring (May – June)',
      harvest: 'Autumn (September – October)',
      durationDays: 130,
    },
    climate: {
      idealTemp: '22°C – 32°C',
      minTemp: 16,
      maxTemp: 38,
      sunlight: 'High radiation (6-7 hrs/day)',
      frostTolerance: 'Sensitive',
    },
    soil: {
      idealPh: '5.5 – 7.0',
      preferredTexture: 'Heavy Clay or Clay Loam with impervious hardpan',
      drainage: 'Controlled drainage; capable of holding standing water',
      salinityTolerance: 'Low',
    },
    irrigation: {
      waterNeedMm: '1100 – 1500 mm (Paddy) or 750 mm (Alternate Wetting and Drying AWD)',
      criticalStages: ['Panicle initiation', 'Heading', 'Milk stage'],
      preferredSystem: 'AWD (Alternate Wetting and Drying) or Laser-leveled basin',
    },
    nutrition: {
      nRate: '100 – 160 kg N/ha (Urea split with nitrification inhibitors)',
      pRate: '40 – 60 kg P2O5/ha',
      kRate: '50 – 80 kg K2O/ha',
      microNutrients: ['Zinc (Zn deficiency causes Khaira disease)', 'Silicon (Si)'],
    },
    diseases: [
      {
        name: 'Rice Blast (Magnaporthe oryzae)',
        symptoms: 'Diamond-shaped lesions with gray centers on leaf blades; neck rot.',
        prevention: 'Balanced nitrogen, avoid cold floodwater, silicon fertilization, resistant varieties.',
      },
    ],
    pests: [
      {
        name: 'Brown Planthopper (Nilaparvata lugens)',
        control: 'Conserve spider predators and mirid bugs; avoid early calendar insecticide sprays.',
      },
    ],
    harvesting: {
      indicators: '80-85% grains straw colored, moisture around 20-22%.',
      handling: 'Slow sun drying or mechanical dryer down to 14% to prevent kernel cracking.',
      expectedYieldTonHa: '5.0 – 9.0 ton/ha',
    },
    regionalAdaptation: {
      southAsia: 'Monsoon transplanting; AWD method reduces methane emissions by 40%.',
      centralAsia: 'Cultivated in river basins; strict water measurement avoids downstream salinization.',
    },
  },
  {
    id: 'corn',
    name: {
      en: 'Corn / Maize',
      uz: "Makkajo'xori",
      ru: 'Кукуруза',
      tr: 'Mısır',
      ar: 'الذرة الصفراء',
      es: 'Maíz',
      de: 'Mais',
      fr: 'Maïs',
    },
    category: 'grain',
    icon: '🌽',
    imageUrl: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80',
    seasons: {
      planting: 'Spring (April – May)',
      harvest: 'Autumn (August – October)',
      durationDays: 110,
    },
    climate: {
      idealTemp: '20°C – 30°C',
      minTemp: 10,
      maxTemp: 35,
      sunlight: 'Full sunlight',
      frostTolerance: 'Sensitive',
    },
    soil: {
      idealPh: '5.8 – 7.0',
      preferredTexture: 'Deep Loam, Silt Loam',
      drainage: 'Well-drained with high organic humus',
      salinityTolerance: 'Moderate',
    },
    irrigation: {
      waterNeedMm: '500 – 800 mm/season',
      criticalStages: ['Tasseling & Silking (severe drought here causes poor kernel set)', 'Grain filling'],
      preferredSystem: 'Center pivot sprinkler or drip irrigation',
    },
    nutrition: {
      nRate: '160 – 240 kg N/ha (Side-dress when plants reach knee-high V6 stage)',
      pRate: '70 – 100 kg P2O5/ha',
      kRate: '80 – 140 kg K2O/ha',
      microNutrients: ['Zinc (Zn)', 'Iron (Fe) in high pH soils'],
    },
    diseases: [
      {
        name: 'Northern Corn Leaf Blight (Exserohilum turcicum)',
        symptoms: 'Long elliptical cigar-shaped grayish-green lesions on leaves.',
        prevention: 'Resistant hybrids, crop rotation with soybean, residue shredding.',
      },
    ],
    pests: [
      {
        name: 'Fall Armyworm (Spodoptera frugiperda)',
        control: 'Pheromone monitoring, neem kernel extract, parasitoid wasps (Telenomus remus).',
      },
    ],
    harvesting: {
      indicators: 'Black layer forms at base of kernel, kernel moisture drops below 20%.',
      handling: 'Dry to 15% for feed grain or 13% for long-term commercial storage.',
      expectedYieldTonHa: '8.0 – 14.0 ton/ha',
    },
    regionalAdaptation: {
      americas: 'Key rotation crop with soybean; high-yielding hybrid performance.',
      centralAsia: 'Used for grain and high-protein green silage; excellent after winter wheat harvest.',
    },
  },
  {
    id: 'tomatoes',
    name: {
      en: 'Tomatoes (Open-field & Greenhouse)',
      uz: 'Pomidor (Dala va Issiqxona)',
      ru: 'Томаты (Помидоры)',
      tr: 'Domates',
      ar: 'الطماطم',
      es: 'Tomate',
      de: 'Tomate',
      fr: 'Tomate',
    },
    category: 'vegetable',
    icon: '🍅',
    imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
    seasons: {
      planting: 'Spring transplanting (March – May) or Autumn in tropical greenhouses',
      harvest: 'Summer through Autumn',
      durationDays: 95,
    },
    climate: {
      idealTemp: '20°C – 28°C Day / 16°C – 19°C Night',
      minTemp: 10,
      maxTemp: 34,
      sunlight: 'High light intensity (>6 hrs direct)',
      frostTolerance: 'Sensitive',
    },
    soil: {
      idealPh: '6.0 – 6.8',
      preferredTexture: 'Sandy Loam with organic compost',
      drainage: 'High drainage; zero tolerance for standing water',
      salinityTolerance: 'Moderate',
    },
    irrigation: {
      waterNeedMm: '400 – 600 mm',
      criticalStages: ['Transplant establishment', 'Flowering', 'Fruit expansion (steady moisture prevents Blossom End Rot)'],
      preferredSystem: 'Drip irrigation with fertigation',
    },
    nutrition: {
      nRate: '120 – 160 kg N/ha',
      pRate: '80 – 100 kg P2O5/ha',
      kRate: '180 – 250 kg K2O/ha (Crucial for sugar content, acidity, and firm skin)',
      microNutrients: ['Calcium (Ca against blossom end rot)', 'Magnesium (Mg)', 'Boron (B)'],
    },
    diseases: [
      {
        name: 'Early Blight (Alternaria solani)',
        symptoms: 'Concentric rings (target pattern) on older lower leaves, surrounded by yellow halos.',
        prevention: 'Drip irrigation (keep foliage dry), copper sprays, remove lower foliage, mulch.',
      },
      {
        name: 'Late Blight (Phytophthora infestans)',
        symptoms: 'Large, dark water-soaked spots with white fluffy mold under humid conditions.',
        prevention: 'Airflow management, avoid planting near potato, certified clean transplants.',
      },
    ],
    pests: [
      {
        name: 'Tomato Leafminer (Tuta absoluta)',
        control: 'Pheromone delta traps, parasitoid Nesidiocoris tenuis, Bacillus thuringiensis.',
      },
      {
        name: 'Whiteflies (Bemisia tabaci)',
        control: 'Yellow sticky cards, insect netting (50 mesh), Encarsia formosa parasitic wasp.',
      },
    ],
    harvesting: {
      indicators: 'Breaker to red-ripe stage depending on market distance.',
      handling: 'Do not refrigerate unripe tomatoes below 12°C to preserve aroma volatiles.',
      expectedYieldTonHa: '45 – 90 ton/ha (Field) / Up to 250 ton/ha (High-tech Greenhouse)',
    },
    regionalAdaptation: {
      centralAsia: 'Renowned high-sugar processing and table tomatoes; drip fertigation avoids blossom blight.',
      mediterranean: 'Open field processing for paste and peeled tomatoes; mulching conserves moisture.',
    },
  },
  {
    id: 'potatoes',
    name: {
      en: 'Potatoes',
      uz: 'Kartoshka',
      ru: 'Картофель',
      tr: 'Patates',
      ar: 'البطاطس',
      es: 'Patata / Papa',
      de: 'Kartoffel',
      fr: 'Pomme de terre',
    },
    category: 'vegetable',
    icon: '🥔',
    imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80',
    seasons: {
      planting: 'Early Spring (March – April) or Summer second crop (July)',
      harvest: 'Summer – Autumn',
      durationDays: 100,
    },
    climate: {
      idealTemp: '16°C – 22°C (Tuberization halts above 27°C)',
      minTemp: 7,
      maxTemp: 28,
      sunlight: 'Full sun',
      frostTolerance: 'Sensitive',
    },
    soil: {
      idealPh: '5.2 – 6.5 (Higher pH increases Common Scab risk)',
      preferredTexture: 'Loose, friable Sandy Loam, Peat, or Silt Loam',
      drainage: 'Excellent internal drainage; avoids tuber suffocation',
      salinityTolerance: 'Low',
    },
    irrigation: {
      waterNeedMm: '450 – 700 mm',
      criticalStages: ['Stolon initiation', 'Tuber bulking (constant moderate moisture prevents knobby tubers)'],
      preferredSystem: 'Sprinkler or drip line placed along ridge',
    },
    nutrition: {
      nRate: '120 – 180 kg N/ha',
      pRate: '90 – 140 kg P2O5/ha',
      kRate: '150 – 220 kg K2O/ha (Prefer potassium sulfate over chloride for dry matter)',
      microNutrients: ['Manganese (Mn)', 'Zinc (Zn)', 'Magnesium (Mg)'],
    },
    diseases: [
      {
        name: 'Potato Late Blight',
        symptoms: 'Water-soaked brown lesions on leaves, rotting tubers with brown dry granular rot.',
        prevention: 'Certified disease-free seed tubers, prevent volunteer potatoes, preventive copper or bio-fungicide.',
      },
      {
        name: 'Common Scab (Streptomyces scabies)',
        symptoms: 'Cork-like raised or pitted lesions on tuber skin.',
        prevention: 'Maintain soil pH below 5.5 in scab-prone fields; keep soil moist during early tuberization.',
      },
    ],
    pests: [
      {
        name: 'Colorado Potato Beetle (Leptinotarsa decemlineata)',
        control: 'Crop rotation by >500m, Beauveria bassiana bio-fungicide, manual collection in small gardens.',
      },
    ],
    harvesting: {
      indicators: 'Haulms (vines) senesced or cut 10-14 days prior to harvest to set skins.',
      handling: 'Cure at 12-15°C with 90% humidity for 10 days before cold storage at 4°C.',
      expectedYieldTonHa: '25 – 45 ton/ha',
    },
    regionalAdaptation: {
      temperate: 'Primary staple crop; rotation with legumes and cereals.',
      centralAsia: 'Two crops per year possible (spring early potato and autumn storage potato).',
    },
  },
  {
    id: 'soybeans',
    name: {
      en: 'Soybeans',
      uz: 'Soya',
      ru: 'Соя',
      tr: 'Soya Fasulyesi',
      ar: 'فول الصويا',
      es: 'Soja / Soya',
      de: 'Sojabohne',
      fr: 'Soja',
    },
    category: 'legume',
    icon: '🌱',
    imageUrl: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&w=800&q=80',
    seasons: {
      planting: 'Spring (May)',
      harvest: 'Early Autumn (September – October)',
      durationDays: 120,
    },
    climate: {
      idealTemp: '20°C – 30°C',
      minTemp: 10,
      maxTemp: 35,
      sunlight: 'Full Sun',
      frostTolerance: 'Sensitive',
    },
    soil: {
      idealPh: '6.0 – 7.0',
      preferredTexture: 'Loam, Silt Loam',
      drainage: 'Well-drained; fixes atmospheric nitrogen via Bradyrhizobium',
      salinityTolerance: 'Low',
    },
    irrigation: {
      waterNeedMm: '450 – 700 mm',
      criticalStages: ['Pod initiation', 'Seed fill'],
      preferredSystem: 'Sprinkler, Pivot, or Furrow',
    },
    nutrition: {
      nRate: '20 – 40 kg N/ha (Starter only; Bradyrhizobium japonicum inoculant supplies 75%+)',
      pRate: '60 – 80 kg P2O5/ha',
      kRate: '70 – 100 kg K2O/ha',
      microNutrients: ['Molybdenum (Mo for nitrogenase enzyme)', 'Cobalt (Co)', 'Iron (Fe)'],
    },
    diseases: [
      {
        name: 'Asian Soybean Rust (Phakopsora pachyrhizi)',
        symptoms: 'Tan to dark brown lesions on lower leaf surfaces; rapid defoliation.',
        prevention: 'Early warning monitoring, early-maturing varieties, bio-fungicides.',
      },
    ],
    pests: [
      {
        name: 'Soybean Aphid (Aphis glycines)',
        control: 'Conserve beneficial parasitoid wasps, pirate bugs (Orius spp.), threshold spraying.',
      },
    ],
    harvesting: {
      indicators: 'Pods turn brown, leaves drop, seed rattles inside pod; moisture 13-14%.',
      handling: 'Combine cylinder speed kept low to prevent seed coat cracking.',
      expectedYieldTonHa: '2.5 – 4.5 ton/ha',
    },
    regionalAdaptation: {
      americas: 'World leading production zones; crucial protein crop in rotation.',
      centralAsia: 'Increasingly cultivated as soil-enriching crop between wheat seasons.',
    },
  },
  {
    id: 'barley',
    name: {
      en: 'Barley (Feed & Malting)',
      uz: 'Arpa',
      ru: 'Ячмень',
      tr: 'Arpa',
      ar: 'الشعير',
      es: 'Cebada',
      de: 'Gerste',
      fr: 'Orge',
    },
    category: 'cereal',
    icon: '🌾',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
    seasons: {
      planting: 'Autumn or Early Spring',
      harvest: 'Late Spring / Early Summer (Ripens 10-14 days earlier than wheat)',
      durationDays: 140,
    },
    climate: {
      idealTemp: '12°C – 22°C',
      minTemp: 2,
      maxTemp: 30,
      sunlight: 'Full sun',
      frostTolerance: 'Hardy',
    },
    soil: {
      idealPh: '6.5 – 8.0',
      preferredTexture: 'Well-drained Loam, Sandy Loam',
      drainage: 'High drainage; does not tolerate waterlogging',
      salinityTolerance: 'High',
    },
    irrigation: {
      waterNeedMm: '350 – 500 mm (High drought tolerance)',
      criticalStages: ['Stem elongation', 'Heading'],
      preferredSystem: 'Sprinkler or rainfed',
    },
    nutrition: {
      nRate: '80 – 120 kg N/ha (Keep lower for malting barley to maintain low grain protein <11%)',
      pRate: '40 – 70 kg P2O5/ha',
      kRate: '40 – 60 kg K2O/ha',
      microNutrients: ['Copper (Cu)', 'Zinc (Zn)'],
    },
    diseases: [
      {
        name: 'Net Blotch (Pyrenophora teres)',
        symptoms: 'Dark brown criss-cross net-like patterns on leaves.',
        prevention: 'Clean seed, 2-year rotation away from cereals, biological seed treatment.',
      },
    ],
    pests: [
      {
        name: 'Grasshoppers & Armyworms',
        control: 'Field margin tilling to destroy egg pods, biocontrol with entomopathogenic fungi.',
      },
    ],
    harvesting: {
      indicators: 'Heads bend downwards, grain moisture under 13%.',
      handling: 'Store in dry aerated storage bin.',
      expectedYieldTonHa: '3.5 – 7.0 ton/ha',
    },
    regionalAdaptation: {
      arid: 'Superior salt and drought resilience; ideal first crop on reclaimed or mildly saline lands.',
      northernEurope: 'High value two-row spring malting varieties.',
    },
  },
];
