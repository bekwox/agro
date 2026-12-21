import { LanguageCode } from '../types';

export interface TranslationDictionary {
  appName: string;
  slogan: string;
  uzbekSlogan: string;
  founderName: string;
  founderRole: string;
  founderDescription: string;
  nav: {
    home: string;
    about: string;
    agronomist: string;
    soil: string;
    cropDoctor: string;
    irrigation: string;
    crops: string;
    weather: string;
    dashboard: string;
    knowledge: string;
    contact: string;
    admin: string;
    privacy: string;
    terms: string;
  };
  welcome: {
    greeting: string;
    introTitle: string;
    introText: string;
    missionLead: string;
    exploreBtn: string;
    aboutBtn: string;
    dontShowAgain: string;
    close: string;
  };
  about: {
    heroTitle: string;
    heroSubtitle: string;
    whatIsTitle: string;
    whatIsText: string;
    whyCreatedTitle: string;
    whyCreatedText: string;
    problemsTitle: string;
    problem1: string;
    problem1Desc: string;
    problem2: string;
    problem2Desc: string;
    problem3: string;
    problem3Desc: string;
    problem4: string;
    problem4Desc: string;
    howAiTitle: string;
    howAiText: string;
    whoCanUseTitle: string;
    who1: string;
    who2: string;
    who3: string;
    who4: string;
    futureGoalsTitle: string;
    futureGoalsText: string;
    mission: string;
    missionDesc: string;
    vision: string;
    visionDesc: string;
    values: string;
    valuesList: string[];
    founderTitle: string;
    founderVision: string;
    founderPhotoUpload: string;
  };
  agronomist: {
    title: string;
    subtitle: string;
    locationPrompt: string;
    cropPrompt: string;
    soilPrompt: string;
    climatePrompt: string;
    askPlaceholder: string;
    sendBtn: string;
    disclaimer: string;
    quickPromptsTitle: string;
    saveToDashboard: string;
    copied: string;
  };
  soil: {
    title: string;
    subtitle: string;
    modeLab: string;
    modeEstimate: string;
    ph: string;
    nitrogen: string;
    phosphorus: string;
    potassium: string;
    organicMatter: string;
    moisture: string;
    texture: string;
    salinity: string;
    analyzeBtn: string;
    analyzing: string;
    soilHealthScore: string;
    status: string;
    limitingFactors: string;
    amendmentPlan: string;
    saveRecord: string;
    historicalRecords: string;
    labDisclaimer: string;
  };
  cropDoctor: {
    title: string;
    subtitle: string;
    uploadInstructions: string;
    choosePhoto: string;
    orSample: string;
    diagnoseBtn: string;
    diagnosing: string;
    conditionFound: string;
    confidence: string;
    symptoms: string;
    causes: string;
    safeSteps: string;
    prevention: string;
    expertAdvice: string;
    scientificDisclaimer: string;
  };
  irrigation: {
    title: string;
    subtitle: string;
    cropSelect: string;
    stageSelect: string;
    soilSelect: string;
    moistureInput: string;
    tempInput: string;
    rainInput: string;
    methodSelect: string;
    calculateBtn: string;
    dailyNeed: string;
    weeklyVolume: string;
    scheduleAdvice: string;
    efficiencyRating: string;
  };
  crops: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    filterAll: string;
    seasons: string;
    climateReq: string;
    soilReq: string;
    irrigationGuide: string;
    nutritionFert: string;
    pestDisease: string;
    harvestGuide: string;
    regionalAdapt: string;
  };
  weather: {
    title: string;
    subtitle: string;
    searchCity: string;
    searchBtn: string;
    currentTemp: string;
    humidity: string;
    wind: string;
    rain: string;
    forecast7Days: string;
    soilTemp: string;
    alertsTitle: string;
    sprayWindow: string;
    frostAlert: string;
    heatStress: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    farmerName: string;
    farmLocation: string;
    totalArea: string;
    activeFields: string;
    soilIndex: string;
    waterScore: string;
    yieldEstimate: string;
    fieldsTitle: string;
    addField: string;
    harvestLogTitle: string;
    addHarvest: string;
    savedAdviceTitle: string;
    exportData: string;
  };
  footer: {
    brand: string;
    founderLine: string;
    sloganLine: string;
    quickLinks: string;
    rights: string;
  };
}

export const translations: Record<LanguageCode, TranslationDictionary> = {
  en: {
    appName: 'AgroYordam AI',
    slogan: 'Smart Agriculture. Better Soil. Higher Yields.',
    uzbekSlogan: 'Aqlli qishloq xo‘jaligi. Sog‘lom tuproq. Yuqori hosildorlik.',
    founderName: 'Eraliyev Muhammadjon',
    founderRole: 'Founder and Creator of AgroYordam AI',
    founderDescription:
      'Eraliyev Muhammadjon is the founder and creator of AgroYordam AI. He initiated this project with the vision of combining artificial intelligence and modern agricultural technologies to help farmers improve soil productivity, grow healthier crops and build a more sustainable agricultural future.',
    nav: {
      home: 'Home',
      about: 'About Us',
      agronomist: 'AI Agronomist',
      soil: 'Soil Intelligence',
      cropDoctor: 'Crop Doctor',
      irrigation: 'Smart Irrigation',
      crops: 'Crop Library',
      weather: 'Weather',
      dashboard: 'Farm Dashboard',
      knowledge: 'Knowledge Hub',
      contact: 'Contact Us',
      admin: 'Admin Panel',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
    },
    welcome: {
      greeting: 'Welcome to AgroYordam AI!',
      introTitle: 'Next-Generation Agricultural Intelligence',
      introText:
        'AgroYordam AI is an intelligent agricultural platform designed to help farmers improve soil health, increase crop productivity and make smarter farming decisions using artificial intelligence and modern agricultural technologies.',
      missionLead:
        'Our mission is to make agricultural knowledge and intelligent farming technologies accessible to everyone.',
      exploreBtn: 'Explore Platform',
      aboutBtn: 'About Us',
      dontShowAgain: "Don't show this intro automatically on next visit",
      close: 'Close',
    },
    about: {
      heroTitle: 'Pioneering Global Agricultural Intelligence',
      heroSubtitle:
        'Bridging computational intelligence and agricultural science to empower growers, agronomists, and communities worldwide.',
      whatIsTitle: 'What is AgroYordam AI?',
      whatIsText:
        'AgroYordam AI is an international precision agriculture platform combining artificial intelligence, meteorological models, and soil agronomy into actionable tools for farmers worldwide.',
      whyCreatedTitle: 'Why Was AgroYordam AI Created?',
      whyCreatedText:
        'Global farming faces severe headwinds: accelerating soil degradation, nutrient depletion, volatile climate patterns, water scarcity, and over-reliance on chemical inputs. AgroYordam AI was created to provide every grower—regardless of location or farm size—with scientific agronomic intelligence.',
      problemsTitle: 'Key Problems We Solve',
      problem1: 'Soil Degradation & Imbalance',
      problem1Desc: 'Diagnosing pH, salinity, and organic matter decay before irreversible crop loss occurs.',
      problem2: 'Fertilizer Misapplication',
      problem2Desc: 'Providing precise nutrient calculations to prevent runoff, soil acidification, and excessive costs.',
      problem3: 'Crop Disease Outbreaks',
      problem3Desc: 'Early visual triage using AI computer vision to halt pathogens before widespread yield loss.',
      problem4: 'Water Waste in Arid Regions',
      problem4Desc: 'Calculating exact evapotranspiration and soil deficits to maximize water efficiency.',
      howAiTitle: 'How Artificial Intelligence Supports Agriculture',
      howAiText:
        'AI processes complex environmental parameters—soil chemistry, canopy imagery, satellite weather matrices, and physiological crop curves—to generate personalized agronomic strategies.',
      whoCanUseTitle: 'Who Can Use The Platform?',
      who1: 'Smallholder Farmers & Family Gardeners',
      who2: 'Commercial Agricultural Enterprises & Cooperatives',
      who3: 'Agronomists, Soil Scientists & Consultants',
      who4: 'Agricultural Universities & Extension Services',
      futureGoalsTitle: 'Future Goals of the Project',
      futureGoalsText:
        'Expanding global sensor integrations, autonomous farm equipment telemetry, localized regional soil maps, and multilingual community exchange.',
      mission: 'MISSION',
      missionDesc: 'Make modern agricultural knowledge and intelligent farming technologies accessible to farmers worldwide.',
      vision: 'VISION',
      visionDesc: 'Create a future where every farmer can use modern technology to protect soil health and improve crop productivity.',
      values: 'VALUES',
      valuesList: [
        'Innovation',
        'Sustainability',
        'Education',
        'Accessibility',
        'Agricultural Development',
        'Environmental Responsibility',
      ],
      founderTitle: 'Founder & Creator Profile',
      founderVision:
        'Combining artificial intelligence and modern agricultural technologies to help farmers improve soil productivity, grow healthier crops and build a more sustainable agricultural future.',
      founderPhotoUpload: 'Upload Profile Photo',
    },
    agronomist: {
      title: 'AI Agronomist Consultation',
      subtitle: 'Ask technical agronomy questions tailored to your geographical zone, soil profile, and crop cycle.',
      locationPrompt: 'Location / Country',
      cropPrompt: 'Target Crop',
      soilPrompt: 'Soil Type',
      climatePrompt: 'Season / Climate',
      askPlaceholder: 'Ask a question (e.g. How can I balance nitrogen without acidifying my sandy loam soil?)...',
      sendBtn: 'Send Consultation',
      disclaimer: 'AI guidance is advisory. Always cross-verify with local certified agronomic laboratories.',
      quickPromptsTitle: 'Recommended Inquiries',
      saveToDashboard: 'Save to Farm Dashboard',
      copied: 'Copied to clipboard!',
    },
    soil: {
      title: 'Soil Intelligence Center',
      subtitle: 'Comprehensive diagnostic dashboard for pH, NPK, organic matter, moisture, and salinity.',
      modeLab: 'Certified Laboratory Report',
      modeEstimate: 'Field Sensor / Estimation',
      ph: 'Soil pH (Acidity/Alkalinity)',
      nitrogen: 'Nitrogen (N) [mg/kg]',
      phosphorus: 'Phosphorus (P) [mg/kg]',
      potassium: 'Potassium (K) [mg/kg]',
      organicMatter: 'Organic Matter [%]',
      moisture: 'Soil Moisture [%]',
      texture: 'Soil Texture',
      salinity: 'Salinity EC [dS/m]',
      analyzeBtn: 'Generate AI Soil Evaluation',
      analyzing: 'Evaluating Soil Chemistry...',
      soilHealthScore: 'Soil Health Index',
      status: 'Current Health Status',
      limitingFactors: 'Key Limiting Factors',
      amendmentPlan: 'Recommended Soil Amendments & Fertilizer Schedule',
      saveRecord: 'Save Record',
      historicalRecords: 'Historical Soil Logs',
      labDisclaimer: 'Clearly differentiating certified laboratory data from estimated sensor metrics.',
    },
    cropDoctor: {
      title: 'AI Crop Doctor',
      subtitle: 'Visual plant disease diagnosis and physiological triage powered by Gemini Vision.',
      uploadInstructions: 'Upload or capture a clear photo of the affected leaf, stem, fruit, or roots',
      choosePhoto: 'Select Plant Photo',
      orSample: 'Or test with a sample disease case:',
      diagnoseBtn: 'Run AI Diagnostic Scan',
      diagnosing: 'Analyzing Leaf Pathology...',
      conditionFound: 'Primary Assessment',
      confidence: 'Diagnostic Confidence',
      symptoms: 'Visible Pathological Symptoms',
      causes: 'Probable Biological / Environmental Causes',
      safeSteps: 'Safe Biological & Cultural Remediation',
      prevention: 'Long-term Preventative Measures',
      expertAdvice: 'When to Consult a Certified Specialist',
      scientificDisclaimer:
        'NOTICE: Computer vision screening is an assistive triage tool, not a definitive laboratory bioassay. Do not apply toxic chemicals without confirmation.',
    },
    irrigation: {
      title: 'Smart Irrigation Planner',
      subtitle: 'FAO-56 evapotranspiration and soil moisture deficit optimization engine.',
      cropSelect: 'Select Crop',
      stageSelect: 'Growth Stage',
      soilSelect: 'Soil Texture',
      moistureInput: 'Current Soil Moisture (%)',
      tempInput: 'Average Temperature (°C)',
      rainInput: 'Expected Rainfall (mm)',
      methodSelect: 'Irrigation Method',
      calculateBtn: 'Calculate Water Requirements',
      dailyNeed: 'Daily Water Requirement',
      weeklyVolume: 'Weekly Volume per Hectare',
      scheduleAdvice: 'Irrigation Schedule Recommendation',
      efficiencyRating: 'Application Efficiency Index',
    },
    crops: {
      title: 'Global Crop Library',
      subtitle: 'Authoritative agronomic database for field crops, orchards, and horticulture.',
      searchPlaceholder: 'Search crops by name, category, or season...',
      filterAll: 'All Crops',
      seasons: 'Seasons & Cycle',
      climateReq: 'Climate & Temperature',
      soilReq: 'Soil Requirements',
      irrigationGuide: 'Irrigation Profile',
      nutritionFert: 'Nutrition & NPK Program',
      pestDisease: 'Pest & Disease Management',
      harvestGuide: 'Harvesting & Post-Harvest',
      regionalAdapt: 'Regional Adaptation Strategies',
    },
    weather: {
      title: 'Global Agricultural Weather',
      subtitle: 'Real-time meteorological forecast with agricultural frost, heat, and spraying windows.',
      searchCity: 'Enter city or region name...',
      searchBtn: 'Update Weather',
      currentTemp: 'Current Temperature',
      humidity: 'Relative Humidity',
      wind: 'Wind Speed',
      rain: 'Precipitation',
      forecast7Days: '7-Day Agronomic Forecast',
      soilTemp: 'Topsoil Temperature',
      alertsTitle: 'Agricultural Risk Alerts',
      sprayWindow: 'Foliar Spraying Window',
      frostAlert: 'Frost Hazard Warning',
      heatStress: 'Heat Stress Risk',
    },
    dashboard: {
      title: 'Farmer Operations Dashboard',
      subtitle: 'Manage your plots, monitor soil records, track irrigation, and record harvest yields.',
      farmerName: 'Farmer Name',
      farmLocation: 'Farm Location',
      totalArea: 'Total Farm Area (Hectares)',
      activeFields: 'Active Plots',
      soilIndex: 'Avg Soil Health',
      waterScore: 'Water Efficiency',
      yieldEstimate: 'Target Yield Index',
      fieldsTitle: 'Active Farm Fields',
      addField: 'Add New Field',
      harvestLogTitle: 'Harvest History & Yield Benchmarks',
      addHarvest: 'Log Harvest',
      savedAdviceTitle: 'Saved Agronomist Records',
      exportData: 'Export Farm Records (JSON)',
    },
    footer: {
      brand: 'AgroYordam AI',
      founderLine: 'Founder: Eraliyev Muhammadjon',
      sloganLine: 'Smart Agriculture. Better Soil. Higher Yields.',
      quickLinks: 'Navigation',
      rights: 'All rights reserved. Global Agricultural Technology Platform.',
    },
  },
  uz: {
    appName: 'AgroYordam AI',
    slogan: 'Aqlli qishloq xo‘jaligi. Sog‘lom tuproq. Yuqori hosildorlik.',
    uzbekSlogan: 'Aqlli qishloq xo‘jaligi. Sog‘lom tuproq. Yuqori hosildorlik.',
    founderName: 'Eraliyev Muhammadjon',
    founderRole: 'AgroYordam AI asoschisi va yaratuvchisi',
    founderDescription:
      'Eraliyev Muhammadjon AgroYordam AI loyihasining asoschisi va yaratuvchisidir. U ushbu loyihani sun’iy intellekt va zamonaviy agrotexnologiyalarni birlashtirib, fermerlarga tuproq unumdorligini oshirish, sog‘lom ekinlar yetishtirish va yanada barqaror qishloq xo‘jaligi kelajagini yaratish maqsadida boshlagan.',
    nav: {
      home: 'Bosh sahifa',
      about: 'Biz haqimizda',
      agronomist: 'AI Agronom',
      soil: 'Tuproq tahlili',
      cropDoctor: 'Ekin doktori',
      irrigation: 'Aqlli sug‘orish',
      crops: 'Ekinlar bazasi',
      weather: 'Ob-havo',
      dashboard: 'Fermer paneli',
      knowledge: 'Bilimlar markazi',
      contact: 'Bog‘lanish',
      admin: 'Admin paneli',
      privacy: 'Maxfiylik siyosati',
      terms: 'Foydalanish shartlari',
    },
    welcome: {
      greeting: 'AgroYordam AI ga xush kelibsiz!',
      introTitle: 'Aqlli qishloq xo‘jaligi platformasi',
      introText:
        'AgroYordam AI — bu sun’iy intellekt va zamonaviy agrotexnologiyalar orqali fermerlarga tuproq unumdorligini oshirish, hosildorlikni ko‘tarish va oqilona qarorlar qabul qilishda yordam beruvchi xalqaro qishloq xo‘jaligi platformasidir.',
      missionLead:
        'Bizning maqsadimiz — agrotexnologik bilimlar va sun’iy intellekt imkoniyatlarini barcha uchun qulay va ochiq qilish.',
      exploreBtn: 'Platformani kashf qilish',
      aboutBtn: 'Biz haqimizda',
      dontShowAgain: 'Keyingi tashriflarda bu xabarni avtomatik ko‘rsatma',
      close: 'Yopish',
    },
    about: {
      heroTitle: 'Global qishloq xo‘jaligi intellekti',
      heroSubtitle:
        'Sun’iy intellekt va agronomiyani birlashtirib, fermerlar va mutaxassislarni qo‘llab-quvvatlaymiz.',
      whatIsTitle: 'AgroYordam AI nima?',
      whatIsText:
        'AgroYordam AI — bu tuproq unumdorligini yaxshilash, ekin kasalliklarini aniqlash va sug‘orishni me’yorlashtirish uchun mo‘ljallangan sun’iy intellekt asosidagi xalqaro tizim.',
      whyCreatedTitle: 'Loyiha nega yaratildi?',
      whyCreatedText:
        'Tuproq sho‘rlanishi, o‘g‘itlarning noto‘g‘ri qo‘llanilishi, suv tanqisligi va iqlim o‘zgarishlari fermerlar oldidagi asosiy muammolardir. AgroYordam AI har bir fermerga ilmiy asoslangan maslahatlar berish uchun yaratilgan.',
      problemsTitle: 'Biz hal qiladigan asosiy muammolar',
      problem1: 'Tuproq degradatsiyasi va sho‘rlanish',
      problem1Desc: 'pH darajasi va sho‘rlanishni aniqlab, tuproqni qayta tiklash choralari.',
      problem2: 'Mineral o‘g‘itlardan samarasiz foydalanish',
      problem2Desc: 'Ekin turiga mos N-P-K nisbatlarini hisoblab, xarajatlarni tejash.',
      problem3: 'Ekin kasalliklari va zararkunandalar',
      problem3Desc: 'Surat orqali kasallikni erta bosqichda aniqlash va biologik himoya.',
      problem4: 'Suv resurslarining isrof bo‘lishi',
      problem4Desc: 'Haqiqiy bug‘lanish va tuproq namligiga asoslangan me’yoriy sug‘orish.',
      howAiTitle: 'Sun’iy intellekt qanday yordam beradi?',
      howAiText:
        'AI tuproq kimyosi, o‘simlik fotosuratlari va ob-havo bashoratlarini tahlil qilib, aniq tavsiyalar beradi.',
      whoCanUseTitle: 'Platformadan kimlar foydalanishi mumkin?',
      who1: 'Fermerlar va tomorqa egalari',
      who2: 'Katta qishloq xo‘jaligi klasterlari',
      who3: 'Agronomlar va tuproqshunos mutaxassislar',
      who4: 'Qishloq xo‘jaligi oliygohlari va tadqiqotchilar',
      futureGoalsTitle: 'Loyiha maqsadlari',
      futureGoalsText:
        'Sun’iy yo‘ldosh tasvirlari, avtonom datchiklar va butun dunyo bo‘ylab fermerlar hamjamiyatini rivojlantirish.',
      mission: 'MISSIYA',
      missionDesc: 'Zamonaviy agronomik bilimlarni barcha fermerlar uchun qulay va ochiq qilish.',
      vision: 'VIZIYA',
      visionDesc: 'Har bir fermer tuproq salomatligini asrash va hosildorlikni oshirish uchun zamonaviy texnologiyalardan foydalana oladigan kelajak.',
      values: 'QADRIYATLAR',
      valuesList: [
        'Innovatsiya',
        'Barqarorlik',
        'Ta’lim',
        'Ochiqlik va qulaylik',
        'Agrosanoat taraqqiyoti',
        'Atrof-muhit mas’uliyati',
      ],
      founderTitle: 'Loyiha asoschisi',
      founderVision:
        'Sun’iy intellekt va zamonaviy agrotexnologiyalarni birlashtirib, fermerlarga tuproq unumdorligini oshirish, sog‘lom ekinlar yetishtirish va yanada barqaror qishloq xo‘jaligi kelajagini yaratish.',
      founderPhotoUpload: 'Surat yuklash',
    },
    agronomist: {
      title: 'AI Agronom maslahatchisi',
      subtitle: 'Iqlimingiz, tuprog‘ingiz va ekiningizga moslashtirilgan ilmiy maslahatlar oling.',
      locationPrompt: 'Hudud / Davlat',
      cropPrompt: 'Ekin turi',
      soilPrompt: 'Tuproq turi',
      climatePrompt: 'Mavsum / Ob-havo',
      askPlaceholder: 'Savolingizni yozing (masalan: G‘o‘za uchun qaysi o‘g‘it me’yori ma’qul?)...',
      sendBtn: 'Maslahat olish',
      disclaimer: 'AI maslahatlari tavsiyaviy xarakterga ega. Zarur hollarda laboratoriya tahlilidan foydalaning.',
      quickPromptsTitle: 'Ommabop savollar',
      saveToDashboard: 'Panelga saqlash',
      copied: 'Nusxalandi!',
    },
    soil: {
      title: 'Tuproq intellekti markazi',
      subtitle: 'pH, azot, fosfor, kaliy, chirindi va sho‘rlanish ko‘rsatkichlarini chuqur tahlil qiling.',
      modeLab: 'Laboratoriya xulosasi',
      modeEstimate: 'Dala datchigi / Baholash',
      ph: 'Tuproq muhiti (pH)',
      nitrogen: 'Azot (N) [mg/kg]',
      phosphorus: 'Fosfor (P) [mg/kg]',
      potassium: 'Kaliy (K) [mg/kg]',
      organicMatter: 'Organik moddalar / Gumus [%]',
      moisture: 'Tuproq namligi [%]',
      texture: 'Mexanik tarkibi',
      salinity: 'Sho‘rlanish (EC) [dS/m]',
      analyzeBtn: 'AI tahlilini boshlash',
      analyzing: 'Tahlil qilinmoqda...',
      soilHealthScore: 'Tuproq salomatlik indeksi',
      status: 'Holati',
      limitingFactors: 'Cheklovchi omillar',
      amendmentPlan: 'Tuproqni yaxshilash va o‘g‘itlash rejasi',
      saveRecord: 'Yozuvni saqlash',
      historicalRecords: 'Oldingi tuproq tahlillari',
      labDisclaimer: 'Laboratoriya natijalari va taxminiy datchik ko‘rsatkichlari aniq ajratiladi.',
    },
    cropDoctor: {
      title: 'Ekin doktori (AI diagnostika)',
      subtitle: 'O‘simlik barglari yoki mevalari fotosurati orqali kasalliklarni aniqlang.',
      uploadInstructions: 'Zararlangan o‘simlikning tiniq fotosuratini yuklang yoki oling',
      choosePhoto: 'Surat tanlash',
      orSample: 'Yoki namunaviy kasallikni tekshiring:',
      diagnoseBtn: 'Tashxis qo‘yish',
      diagnosing: 'Kasallik tahlil qilinmoqda...',
      conditionFound: 'Aniqlangan holat',
      confidence: 'Ishonchlilik darajasi',
      symptoms: 'Ko‘rinib turgan alomatlar',
      causes: 'Kelib chiqish sabablari',
      safeSteps: 'Xavfsiz biologik va agrotexnik choralar',
      prevention: 'Kelgusidagi profilaktika',
      expertAdvice: 'Qachon mutaxassisga murojaat qilish kerak?',
      scientificDisclaimer:
        'OGOHLANTIRISH: Kompyuter ko‘rish tizimi dastlabki yo‘naltiruvchi tashxis hisoblanadi. Toksik kimyoviy vositalarni qo‘llashdan oldin agronom bilan maslahatlashing.',
    },
    irrigation: {
      title: 'Aqlli sug‘orish tizimi',
      subtitle: 'FAO-56 me’yorlari asosida suv sarfini aniq hisoblang.',
      cropSelect: 'Ekin turini tanlang',
      stageSelect: 'Rivojlanish bosqichi',
      soilSelect: 'Tuproq turi',
      moistureInput: 'Amaldagi namlik (%)',
      tempInput: 'O‘rtacha harorat (°C)',
      rainInput: 'Kutilayotgan yog‘in (mm)',
      methodSelect: 'Sug‘orish usuli',
      calculateBtn: 'Suv sarfini hisoblash',
      dailyNeed: 'Kunlik suv talabi',
      weeklyVolume: 'Haftalik hajm (gektariga m³)',
      scheduleAdvice: 'Sug‘orish jadvali bo‘yicha tavsiya',
      efficiencyRating: 'Samaradorlik darajasi',
    },
    crops: {
      title: 'Xalqaro ekinlar ensiklopediyasi',
      subtitle: 'Bug‘doy, paxta, sholi, makkajo‘xori, pomidor va boshqa ekinlar bo‘yicha to‘liq qo‘llanma.',
      searchPlaceholder: 'Ekin nomi yoki toifasi bo‘yicha qidiring...',
      filterAll: 'Barcha ekinlar',
      seasons: 'Ekish va hosil mavsumi',
      climateReq: 'Iqlim talablari',
      soilReq: 'Tuproq talablari',
      irrigationGuide: 'Sug‘orish tartibi',
      nutritionFert: 'Oziqlantirish va NPK',
      pestDisease: 'Kasallik va zararkunandalar',
      harvestGuide: 'Hosil yig‘imi',
      regionalAdapt: 'Mintaqaviy moslashuv',
    },
    weather: {
      title: 'Qishloq xo‘jaligi ob-havosi',
      subtitle: 'Haqiqiy vaqt rejimida harorat, yog‘inlar, sovuq urish xavfi va purkash oynalari.',
      searchCity: 'Shahar yoki hududni kiriting...',
      searchBtn: 'Ob-havoni yangilash',
      currentTemp: 'Hozirgi harorat',
      humidity: 'Nisbiy namlik',
      wind: 'Shamol tezligi',
      rain: 'Yog‘ingarchilik',
      forecast7Days: '7 kunlik agronomik prognoz',
      soilTemp: 'Tuproq yuzasi harorati',
      alertsTitle: 'Agro-xavf ogohlantirishlari',
      sprayWindow: 'Dorilash va purkash sharoiti',
      frostAlert: 'Sovuq urish xavfi',
      heatStress: 'Issiqlik stressi xavfi',
    },
    dashboard: {
      title: 'Fermer boshqaruv paneli',
      subtitle: 'Maydonlaringizni kuzating, tuproq tahlillarini saqlang va hosildorlikni taqqoslang.',
      farmerName: 'Fermer ismi',
      farmLocation: 'Xo‘jalik joylashuvi',
      totalArea: 'Umumiy yer maydoni (gektar)',
      activeFields: 'Faol maydonlar',
      soilIndex: 'O‘rtacha tuproq salomatligi',
      waterScore: 'Suv tejash ko‘rsatkichi',
      yieldEstimate: 'Kutilayotgan hosil indeksi',
      fieldsTitle: 'Ekin maydonlari',
      addField: 'Yangi maydon qo‘shish',
      harvestLogTitle: 'Hosil tarixi va monitoring',
      addHarvest: 'Hosilni qayd etish',
      savedAdviceTitle: 'Saqlangan AI tavsiyalari',
      exportData: 'Ma’lumotlarni eksport qilish (JSON)',
    },
    footer: {
      brand: 'AgroYordam AI',
      founderLine: 'Asoschi: Eraliyev Muhammadjon',
      sloganLine: 'Aqlli qishloq xo‘jaligi. Sog‘lom tuproq. Yuqori hosildorlik.',
      quickLinks: 'Bo‘limlar',
      rights: 'Barcha huquqlar himoyalangan. Xalqaro agrotexnologiya platformasi.',
    },
  },
  ru: {
    appName: 'AgroYordam AI',
    slogan: 'Умное сельское хозяйство. Здоровая почва. Высокий урожай.',
    uzbekSlogan: 'Aqlli qishloq xo‘jaligi. Sog‘lom tuproq. Yuqori hosildorlik.',
    founderName: 'Эралиев Мухаммаджон',
    founderRole: 'Основатель и создатель AgroYordam AI',
    founderDescription:
      'Эралиев Мухаммаджон — основатель и создатель AgroYordam AI. Он инициировал этот проект с видением объединения искусственного интеллекта и современных агротехнологий, чтобы помочь фермерам повысить плодородие почв, выращивать здоровые культуры и строить устойчивое сельскохозяйственное будущее.',
    nav: {
      home: 'Главная',
      about: 'О проекте',
      agronomist: 'AI Агроном',
      soil: 'Анализ почвы',
      cropDoctor: 'Доктор растений',
      irrigation: 'Умный полив',
      crops: 'База культур',
      weather: 'Погода',
      dashboard: 'Панель фермера',
      knowledge: 'База знаний',
      contact: 'Контакты',
      admin: 'Панель админа',
      privacy: 'Политика конфиденциальности',
      terms: 'Условия использования',
    },
    welcome: {
      greeting: 'Добро пожаловать в AgroYordam AI!',
      introTitle: 'Интеллектуальная аграрная платформа',
      introText:
        'AgroYordam AI — это международная платформа, созданная для того, чтобы помочь фермерам улучшать здоровье почвы, повышать урожайность и принимать взвешенные решения с помощью ИИ.',
      missionLead:
        'Наша миссия — сделать передовые агротехнологии и знания доступными каждому аграрию.',
      exploreBtn: 'Изучить платформу',
      aboutBtn: 'О нас',
      dontShowAgain: 'Не показывать это приветствие повторно',
      close: 'Закрыть',
    },
    about: {
      heroTitle: 'Глобальный сельскохозяйственный интеллект',
      heroSubtitle:
        'Синтез вычислительного интеллекта и агрономии для фермеров по всему миру.',
      whatIsTitle: 'Что такое AgroYordam AI?',
      whatIsText:
        'AgroYordam AI — это комплексная платформа точного земледелия, объединяющая ИИ, метеорологию и почвоведение.',
      whyCreatedTitle: 'Зачем создан проект?',
      whyCreatedText:
        'Деградация почв, засоление, засухи и нерациональное применение удобрений угрожают продовольственной безопасности. Мы создали платформу для научного сопровождения каждого фермера.',
      problemsTitle: 'Решаемые проблемы',
      problem1: 'Истощение и засоление почвы',
      problem1Desc: 'Контроль pH, структуры и гумуса для предотвращения деградации.',
      problem2: 'Дисбаланс минеральных удобрений',
      problem2Desc: 'Точный расчет норм NPK без химического загрязнения почв.',
      problem3: 'Вспышки болезней и вредителей',
      problem3Desc: 'Компьютерное зрение для мгновенной диагностики на ранних стадиях.',
      problem4: 'Дефицит водных ресурсов',
      problem4Desc: 'Расчет полива по методике ФАО для максимальной экономии воды.',
      howAiTitle: 'Как ИИ помогает земледелию',
      howAiText:
        'ИИ анализирует многомерные данные почвы, снимки растений и метеоданные для составления персональных технологических карт.',
      whoCanUseTitle: 'Для кого предназначена платформа?',
      who1: 'Фермеры и владельцы подсобных хозяйств',
      who2: 'Агрохолдинги и кооперативы',
      who3: 'Профессиональные агрономы и почвоведы',
      who4: 'Аграрные университеты и исследовательские центры',
      futureGoalsTitle: 'Цели развития',
      futureGoalsText:
        'Интеграция полевых IoT-датчиков, спутниковой спектрометрии и глобального экспертного сообщества.',
      mission: 'МИССИЯ',
      missionDesc: 'Сделать современные агротехнологии и знания доступными для каждого фермера.',
      vision: 'ВИДЕНИЕ',
      visionDesc: 'Будущее, в котором каждый аграрий защищает плодородие почв и растит богатый урожай с помощью передовых технологий.',
      values: 'ЦЕННОСТИ',
      valuesList: [
        'Инновации',
        'Экологическая устойчивость',
        'Образование',
        'Доступность',
        'Развитие агросектора',
        'Ответственность перед природой',
      ],
      founderTitle: 'Основатель проекта',
      founderVision:
        'Объединение искусственного интеллекта и современных агротехнологий для оздоровления почв и устойчивого будущего.',
      founderPhotoUpload: 'Загрузить фото',
    },
    agronomist: {
      title: 'Консультация с AI Агрономом',
      subtitle: 'Задавайте практические вопросы с учетом вашего региона, типа почвы и фазы вегетации.',
      locationPrompt: 'Регион / Страна',
      cropPrompt: 'Культура',
      soilPrompt: 'Тип почвы',
      climatePrompt: 'Сезон / Климат',
      askPlaceholder: 'Задайте вопрос (например: Как улучшить усвоение фосфора на карбонатной почве?)...',
      sendBtn: 'Получить консультацию',
      disclaimer: 'Рекомендации носят консультационный характер. При сомнениях проводите лабораторные анализы.',
      quickPromptsTitle: 'Популярные запросы',
      saveToDashboard: 'Сохранить в панель',
      copied: 'Скопировано в буфер обмена!',
    },
    soil: {
      title: 'Интеллектуальный анализ почвы',
      subtitle: 'Диагностика pH, азота, фосфора, калия, органического вещества и засоления.',
      modeLab: 'Лабораторный анализ',
      modeEstimate: 'Полевой датчик / Оценка',
      ph: 'Реакция среды (pH)',
      nitrogen: 'Азот (N) [мг/кг]',
      phosphorus: 'Фосфор (P) [мг/кг]',
      potassium: 'Калий (K) [мг/кг]',
      organicMatter: 'Органическое вещество / Гумус [%]',
      moisture: 'Влажность почвы [%]',
      texture: 'Гранулометрический состав',
      salinity: 'Засоление (EC) [дСм/м]',
      analyzeBtn: 'Анализировать почву',
      analyzing: 'Обработка данных почвы...',
      soilHealthScore: 'Индекс здоровья почвы',
      status: 'Состояние',
      limitingFactors: 'Лимитирующие факторы',
      amendmentPlan: 'План мелиорации и внесения удобрений',
      saveRecord: 'Сохранить пробу',
      historicalRecords: 'История анализов',
      labDisclaimer: 'Четкое разграничение проверенных лабораторных данных и расчетных оценок датчиков.',
    },
    cropDoctor: {
      title: 'AI Доктор растений',
      subtitle: 'Определение заболеваний и дефицитов питания по фотографиям листьев.',
      uploadInstructions: 'Загрузите четкое фото пораженного листа, стебля или плода',
      choosePhoto: 'Выбрать фото',
      orSample: 'Или протестируйте на примере:',
      diagnoseBtn: 'Начать диагностику',
      diagnosing: 'Анализ симптомов...',
      conditionFound: 'Предварительный диагноз',
      confidence: 'Уровень уверенности',
      symptoms: 'Визуальные симптомы',
      causes: 'Вероятные причины',
      safeSteps: 'Безопасные биологические меры',
      prevention: 'Профилактика',
      expertAdvice: 'Когда необходима консультация специалиста',
      scientificDisclaimer:
        'ВНИМАНИЕ: Экспресс-анализ с помощью машинного зрения является ориентировочным. Не применяйте опасные химикаты без подтверждения.',
    },
    irrigation: {
      title: 'Умный расчет полива',
      subtitle: 'Оптимизация влагообеспеченности на основе методологии ФАО-56.',
      cropSelect: 'Выберите культуру',
      stageSelect: 'Фаза вегетации',
      soilSelect: 'Тип почвы',
      moistureInput: 'Текущая влажность (%)',
      tempInput: 'Средняя температура (°C)',
      rainInput: 'Ожидаемые осадки (мм)',
      methodSelect: 'Способ полива',
      calculateBtn: 'Рассчитать норму полива',
      dailyNeed: 'Суточная потребность',
      weeklyVolume: 'Объем на неделю (м³/га)',
      scheduleAdvice: 'Режим и интервал полива',
      efficiencyRating: 'Коэффициент эффективности',
    },
    crops: {
      title: 'Международный атлас культур',
      subtitle: 'Подробное агрономическое руководство по возделыванию основных мировых культур.',
      searchPlaceholder: 'Поиск культуры по названию или категории...',
      filterAll: 'Все культуры',
      seasons: 'Сроки сева и уборки',
      climateReq: 'Требования к климату',
      soilReq: 'Требования к почве',
      irrigationGuide: 'Режим орошения',
      nutritionFert: 'Питание и схема NPK',
      pestDisease: 'Защита от болезней и вредителей',
      harvestGuide: 'Сбор урожая',
      regionalAdapt: 'Региональная адаптация',
    },
    weather: {
      title: 'Агрометеорология',
      subtitle: 'Прогноз погоды, агрономические риски заморозков, теплового стресса и окна опрыскивания.',
      searchCity: 'Введите город или регион...',
      searchBtn: 'Обновить прогноз',
      currentTemp: 'Температура сейчас',
      humidity: 'Влажность воздуха',
      wind: 'Скорость ветра',
      rain: 'Осадки',
      forecast7Days: 'Агропрогноз на 7 дней',
      soilTemp: 'Температура верхнего слоя почвы',
      alertsTitle: 'Агроклиматические предупреждения',
      sprayWindow: 'Окно для опрыскивания',
      frostAlert: 'Угроза заморозков',
      heatStress: 'Риск теплового стресса',
    },
    dashboard: {
      title: 'Панель управления фермой',
      subtitle: 'Контролируйте участки, сохраняйте историю анализов почвы и ведите учет урожая.',
      farmerName: 'Имя фермера',
      farmLocation: 'Местоположение хозяйства',
      totalArea: 'Общая площадь (га)',
      activeFields: 'Активные поля',
      soilIndex: 'Индекс почвы',
      waterScore: 'Эффективность воды',
      yieldEstimate: 'Прогноз урожайности',
      fieldsTitle: 'Поля и участки',
      addField: 'Добавить поле',
      harvestLogTitle: 'Журнал сбора урожая',
      addHarvest: 'Записать сбор',
      savedAdviceTitle: 'Сохраненные рекомендации AI',
      exportData: 'Экспорт данных (JSON)',
    },
    footer: {
      brand: 'AgroYordam AI',
      founderLine: 'Основатель: Эралиев Мухаммаджон',
      sloganLine: 'Умное сельское хозяйство. Здоровая почва. Высокий урожай.',
      quickLinks: 'Разделы',
      rights: 'Все права защищены. Международная платформа агротехнологий.',
    },
  },
  tr: {
    appName: 'AgroYordam AI',
    slogan: 'Akıllı Tarım. Sağlıklı Toprak. Yüksek Verim.',
    uzbekSlogan: 'Aqlli qishloq xo‘jaligi. Sog‘lom tuproq. Yuqori hosildorlik.',
    founderName: 'Eraliyev Muhammadjon',
    founderRole: 'AgroYordam AI Kurucusu ve Geliştiricisi',
    founderDescription:
      'Eraliyev Muhammadjon, AgroYordam AI projesinin kurucusu ve geliştiricisidir. Çiftçilerin toprak verimliliğini artırmalarına, daha sağlıklı ürünler yetiştirmelerine ve sürdürülebilir bir tarımsal gelecek inşa etmelerine yardımcı olmak için yapay zeka ile modern tarım teknolojilerini bir araya getirme vizyonuyla bu projeyi başlattı.',
    nav: {
      home: 'Ana Sayfa',
      about: 'Hakkımızda',
      agronomist: 'AI Ziraat Mühendisi',
      soil: 'Toprak Analizi',
      cropDoctor: 'Bitki Doktoru',
      irrigation: 'Akıllı Sulama',
      crops: 'Bitki Kütüphanesi',
      weather: 'Hava Durumu',
      dashboard: 'Çiftçi Paneli',
      knowledge: 'Bilgi Merkezi',
      contact: 'İletişim',
      admin: 'Yönetici Paneli',
      privacy: 'Gizlilik Politikası',
      terms: 'Kullanım Şartları',
    },
    welcome: {
      greeting: "AgroYordam AI'ya Hoş Geldiniz!",
      introTitle: 'Geleceğin Akıllı Tarım Platformu',
      introText:
        'AgroYordam AI, yapay zeka ve modern tarım teknolojilerini kullanarak çiftçilerin toprak sağlığını iyileştirmelerine, ürün verimliliğini artırmalarına ve daha akıllı kararlar almalarına yardımcı olmak için tasarlanmış uluslararası bir platformdur.',
      missionLead:
        'Misyonumuz, tarımsal bilgiyi ve akıllı tarım teknolojilerini tüm dünyada herkes için erişilebilir kılmaktır.',
      exploreBtn: 'Platformu Keşfet',
      aboutBtn: 'Hakkımızda',
      dontShowAgain: 'Bu tanıtımı bir sonraki ziyarette otomatik gösterme',
      close: 'Kapat',
    },
    about: {
      heroTitle: 'Küresel Tarımsal Yapay Zeka',
      heroSubtitle:
        'Toprak sağlığını korumak ve verimliliği artırmak için veri bilimini ziraatle buluşturuyoruz.',
      whatIsTitle: 'AgroYordam AI Nedir?',
      whatIsText:
        'AgroYordam AI, çiftçiler için yapay zeka destekli toprak sağlığı, hastalık teşhisi ve sulama optimizasyonu sunan küresel bir platformdur.',
      whyCreatedTitle: 'Neden Kuruldu?',
      whyCreatedText:
        'Toprak tuzlanması, aşırı gübreleme, kuraklık ve iklim dalgalanmaları karşısında her üreticiye bilimsel rehberlik sunmak amacıyla hayata geçirildi.',
      problemsTitle: 'Çözdüğümüz Sorunlar',
      problem1: 'Toprak Bozulması ve Tuzlanma',
      problem1Desc: 'pH ve organik madde takibi ile toprak restorasyonu.',
      problem2: 'Bilinçsiz Gübre Kullanımı',
      problem2Desc: 'Doğru N-P-K oranları ile maliyet ve çevre kirliliğini azaltma.',
      problem3: 'Hastalık Salgınları',
      problem3Desc: 'Görüntü işleme ile erken aşamada bitki patolojisi tespiti.',
      problem4: 'Su İsrafı',
      problem4Desc: 'FAO modelleriyle buharlaşma ve toprak nemine dayalı hassas sulama.',
      howAiTitle: 'Yapay Zeka Tarıma Nasıl Katkı Sağlar?',
      howAiText:
        'Toprak parametreleri ve uydu hava verilerini işleyerek kişiselleştirilmiş tarımsal reçeteler üretir.',
      whoCanUseTitle: 'Kimler Kullanabilir?',
      who1: 'Küçük Aile Çiftçileri ve Bahçıvanlar',
      who2: 'Tarımsal İşletmeler ve Kooperatifler',
      who3: 'Ziraat Mühendisleri ve Danışmanlar',
      who4: 'Tarım Üniversiteleri ve Araştırmacılar',
      futureGoalsTitle: 'Gelecek Hedefleri',
      futureGoalsText: 'Toprak sensör entegrasyonu ve çok dilli küresel çiftçi ağı.',
      mission: 'MİSYON',
      missionDesc: 'Modern tarımsal bilgiyi ve akıllı teknolojileri dünya çapında erişilebilir kılmak.',
      vision: 'VİZYON',
      visionDesc: 'Her çiftçinin toprak sağlığını korumak ve verimi artırmak için modern teknolojiden yararlandığı bir gelecek.',
      values: 'DEĞERLER',
      valuesList: [
        'İnovasyon',
        'Sürdürülebilirlik',
        'Eğitim',
        'Erişilebilirlik',
        'Tarımsal Kalkınma',
        'Çevresel Sorumluluk',
      ],
      founderTitle: 'Kurucu Profili',
      founderVision:
        'Toprak verimliliğini artırmak ve sürdürülebilir tarımsal gelecek inşa etmek için yapay zekayı agroteknolojiyle birleştirmek.',
      founderPhotoUpload: 'Fotoğraf Yükle',
    },
    agronomist: {
      title: 'AI Ziraat Mühendisi',
      subtitle: 'Bölgenize ve ekininize özel bilimsel tarım tavsiyeleri alın.',
      locationPrompt: 'Konum / Ülke',
      cropPrompt: 'Ürün Türü',
      soilPrompt: 'Toprak Türü',
      climatePrompt: 'Mevsim / İklim',
      askPlaceholder: 'Sorunuzu yazın (örn: Pamukta potasyum eksikliğini nasıl gideririm?)...',
      sendBtn: 'Danışmanlık Al',
      disclaimer: 'Tavsiyeler yönlendiricidir; kritik durumlarda laboratuvar tahlillerine başvurun.',
      quickPromptsTitle: 'Önerilen Sorular',
      saveToDashboard: 'Panele Kaydet',
      copied: 'Kopyalandı!',
    },
    soil: {
      title: 'Toprak Zekası Merkezi',
      subtitle: 'pH, NPK, organik madde, nem ve tuzluluk değerlerini derinlemesine analiz edin.',
      modeLab: 'Onaylı Laboratuvar Raporu',
      modeEstimate: 'Tarla Sensörü / Tahmin',
      ph: 'Toprak pH Değeri',
      nitrogen: 'Azot (N) [mg/kg]',
      phosphorus: 'Fosfor (P) [mg/kg]',
      potassium: 'Potasyum (K) [mg/kg]',
      organicMatter: 'Organik Madde / Humus [%]',
      moisture: 'Toprak Nemi [%]',
      texture: 'Toprak Yapısı',
      salinity: 'Tuzluluk (EC) [dS/m]',
      analyzeBtn: 'Toprağı Değerlendir',
      analyzing: 'Değerlendiriliyor...',
      soilHealthScore: 'Toprak Sağlığı Skoru',
      status: 'Durum',
      limitingFactors: 'Kısıtlayıcı Faktörler',
      amendmentPlan: 'Toprak İyileştirme ve Gübreleme Planı',
      saveRecord: 'Kaydı Sakla',
      historicalRecords: 'Geçmiş Analizler',
      labDisclaimer: 'Ölçülen laboratuvar verileri ile tahmini sensör verileri açıkça ayrılmıştır.',
    },
    cropDoctor: {
      title: 'AI Bitki Doktoru',
      subtitle: 'Yaprak fotoğrafları ile hastalık ve besin eksikliği teşhisi.',
      uploadInstructions: 'Hastalıklı yaprak veya meyvenin net fotoğrafını yükleyin',
      choosePhoto: 'Fotoğraf Seç',
      orSample: 'Veya örnek vakayı test edin:',
      diagnoseBtn: 'Teşhisi Başlat',
      diagnosing: 'Fotoğraf tahlil ediliyor...',
      conditionFound: 'Tespit Edilen Durum',
      confidence: 'Güven Oranı',
      symptoms: 'Gözlemlenen Belirtiler',
      causes: 'Olası Nedenler',
      safeSteps: 'Güvenli Biyolojik Önlemler',
      prevention: 'Önleyici Tedbirler',
      expertAdvice: 'Uzmana Ne Zaman Danışılmalı?',
      scientificDisclaimer:
        'UYARI: Görsel analiz ön eleme aracıdır. Doğrulama yapmadan ağır kimyasallar uygulamayınız.',
    },
    irrigation: {
      title: 'Akıllı Sulama Sistemi',
      subtitle: 'FAO-56 kılavuzuna dayalı hassas su ihtiyacı hesaplama.',
      cropSelect: 'Ürün Seçin',
      stageSelect: 'Gelişim Evresi',
      soilSelect: 'Toprak Yapısı',
      moistureInput: 'Mevcut Nem (%)',
      tempInput: 'Ortalama Sıcaklık (°C)',
      rainInput: 'Beklenen Yağış (mm)',
      methodSelect: 'Sulama Yöntemi',
      calculateBtn: 'Su İhtiyacını Hesapla',
      dailyNeed: 'Günlük Su İhtiyacı',
      weeklyVolume: 'Haftalık Hacim (m³/ha)',
      scheduleAdvice: 'Sulama Takvimi Tavsiyesi',
      efficiencyRating: 'Uygulama Verimliliği',
    },
    crops: {
      title: 'Küresel Bitki Kütüphanesi',
      subtitle: 'Buğday, pamuk, pirinç, mısır, domates ve daha fazlası için kapsamlı rehber.',
      searchPlaceholder: 'Bitki adı veya kategori arayın...',
      filterAll: 'Tüm Bitkiler',
      seasons: 'Ekim ve Hasat Dönemi',
      climateReq: 'İklim İhtiyacı',
      soilReq: 'Toprak İhtiyacı',
      irrigationGuide: 'Sulama Profili',
      nutritionFert: 'Gübreleme ve NPK',
      pestDisease: 'Hastalık ve Zararlılar',
      harvestGuide: 'Hasat Kılavuzu',
      regionalAdapt: 'Bölgesel Uyum',
    },
    weather: {
      title: 'Tarımsal Hava Durumu',
      subtitle: 'Anlık sıcaklık, don riski ve ilaçlama uygunluk pencereleri.',
      searchCity: 'Şehir veya bölge yazın...',
      searchBtn: 'Hava Durumunu Getir',
      currentTemp: 'Mevcut Sıcaklık',
      humidity: 'Bağıl Nem',
      wind: 'Rüzgar Hızı',
      rain: 'Yağış',
      forecast7Days: '7 Günlük Tarımsal Tahmin',
      soilTemp: 'Toprak Üstü Sıcaklığı',
      alertsTitle: 'Tarımsal Uyarılar',
      sprayWindow: 'İlaçlama Koşulları',
      frostAlert: 'Don Tehlikesi',
      heatStress: 'Sıcaklık Stresi',
    },
    dashboard: {
      title: 'Çiftçi Yönetim Paneli',
      subtitle: 'Tarlalarınızı yönetin, toprak kayıtlarınızı tutun ve verimi izleyin.',
      farmerName: 'Çiftçi Adı',
      farmLocation: 'Çiftlik Konumu',
      totalArea: 'Toplam Alan (Hektar)',
      activeFields: 'Aktif Parseller',
      soilIndex: 'Ort. Toprak Sağlığı',
      waterScore: 'Su Verimliliği',
      yieldEstimate: 'Beklenen Verim',
      fieldsTitle: 'Tarlalar',
      addField: 'Yeni Tarla Ekle',
      harvestLogTitle: 'Hasat Geçmişi',
      addHarvest: 'Hasat Kaydet',
      savedAdviceTitle: 'Kayıtlı AI Tavsiyeleri',
      exportData: 'Verileri Dışa Aktar (JSON)',
    },
    footer: {
      brand: 'AgroYordam AI',
      founderLine: 'Kurucu: Eraliyev Muhammadjon',
      sloganLine: 'Akıllı Tarım. Sağlıklı Toprak. Yüksek Verim.',
      quickLinks: 'Bölümler',
      rights: 'Tüm hakları saklıdır. Küresel Tarım Teknolojileri Platformu.',
    },
  },
  ar: {
    appName: 'AgroYordam AI',
    slogan: 'زراعة ذكية. تربة أفضل. إنتاجية أعلى.',
    uzbekSlogan: 'Aqlli qishloq xo‘jaligi. Sog‘lom tuproq. Yuqori hosildorlik.',
    founderName: 'إيرالييف محمد جان',
    founderRole: 'مؤسس ومبتكر منصة AgroYordam AI',
    founderDescription:
      'إيرالييف محمد جان هو مؤسس ومبتكر AgroYordam AI. أطلق هذا المشروع برؤية تدمج الذكاء الاصطناعي مع التقنيات الزراعية الحديثة لمساعدة المزارعين على تحسين خصوبة التربة وإنتاج محاصيل أكثر صحة وبناء مستقبل زراعي مستدام.',
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      agronomist: 'المرشد الزراعي الذكي',
      soil: 'ذكاء التربة',
      cropDoctor: 'طبيب المحاصيل',
      irrigation: 'الري الذكي',
      crops: 'موسوعة المحاصيل',
      weather: 'الطقس الزراعي',
      dashboard: 'لوحة المزارع',
      knowledge: 'مركز المعرفة',
      contact: 'اتصل بنا',
      admin: 'لوحة الإدارة',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الخدمة',
    },
    welcome: {
      greeting: 'مرحبًا بكم في AgroYordam AI!',
      introTitle: 'المنصة الذكية للزراعة العالمية',
      introText:
        'منصة AgroYordam AI هي نظام زراعي ذكي يهدف لمساعدة المزارعين على تحسين صحة التربة وزيادة الإنتاجية واتخاذ قرارات زراعية مستنيرة باستخدام الذكاء الاصطناعي.',
      missionLead:
        'مهمتنا هي جعل المعرفة الزراعية والتقنيات الذكية في متناول الجميع حول العالم.',
      exploreBtn: 'استكشف المنصة',
      aboutBtn: 'من نحن',
      dontShowAgain: 'عدم إظهار هذه المقدمة تلقائيًا في الزيارة القادمة',
      close: 'إغلاق',
    },
    about: {
      heroTitle: 'ذكاء زراعي عالمي رائد',
      heroSubtitle:
        'ربط الذكاء الاصطناعي بعلوم التربة لدعم المزارعين في كل مكان.',
      whatIsTitle: 'ما هي AgroYordam AI؟',
      whatIsText:
        'منصة دولية للزراعة الدقيقة تدمج الذكاء الاصطناعي ونماذج الطقس وتوازن العناصر الغذائية لدعم المزارعين.',
      whyCreatedTitle: 'لماذا تم إنشاء المشروع؟',
      whyCreatedText:
        'لمواجهة تدهور التربة والملوحة وهدر المياه وتغيرات المناخ، وتقديم استشارات علمية دقيقة لكل مزارع.',
      problemsTitle: 'المشاكل التي نحلها',
      problem1: 'تدهور وملوحة التربة',
      problem1Desc: 'مراقبة درجة الحموضة والمادة العضوية واستعادة خصوبة الأرض.',
      problem2: 'الاستخدام غير المتوازن للأسمدة',
      problem2Desc: 'حساب النسب الدقيقة للنيتروجين والفوسفور والبوتاسيوم.',
      problem3: 'انتشار آفات وأمراض المحاصيل',
      problem3Desc: 'تشخيص فوري للأمراض عبر الرؤية الحاسوبية.',
      problem4: 'هدر المياه في المناطق الجافة',
      problem4Desc: 'تحديد دقيق لاحتياجات الري وفق معايير منظمة الفاو.',
      howAiTitle: 'كيف يدعم الذكاء الاصطناعي الزراعة؟',
      howAiText:
        'تحليل خواص التربة وصور النباتات والطقس لصياغة استراتيجيات زراعية ملائمة لكل حقل.',
      whoCanUseTitle: 'من يمكنه استخدام المنصة؟',
      who1: 'صغار المزارعين وأصحاب البساتين',
      who2: 'الشركات الزراعية والتعاونيات',
      who3: 'المهندسون وخبراء التربة',
      who4: 'الجامعات والمراكز البحثية الزراعية',
      futureGoalsTitle: 'أهداف المستقبل',
      futureGoalsText: 'توسيع الربط مع المستشعرات الميدانية وأقمار الرصد ومجتمع زراعي تفاعلي.',
      mission: 'المهمة',
      missionDesc: 'إتاحة المعرفة الزراعية والتقنيات الذكية لجميع المزارعين في العالم.',
      vision: 'الرؤية',
      visionDesc: 'مستقبل يتمكن فيه كل مزارع من حماية التربة وزيادة المحصول بتقنيات متقدمة.',
      values: 'القيم',
      valuesList: [
        'الابتكار',
        'الاستدامة',
        'التعليم',
        'سهولة الوصول',
        'التطوير الزراعي',
        'المسؤولية البيئية',
      ],
      founderTitle: 'ملف المؤسس',
      founderVision:
        'الجمع بين الذكاء الاصطناعي والتقنيات الزراعية الحديثة لتحسين خصوبة التربة ومستقبل زراعي مستدام.',
      founderPhotoUpload: 'تحميل صورة',
    },
    agronomist: {
      title: 'استشارة المرشد الزراعي AI',
      subtitle: 'احصل على إجابات علمية تناسب منطقتك ونوع تربتك ومرحلة نمو محصولك.',
      locationPrompt: 'الموقع / الدولة',
      cropPrompt: 'نوع المحصول',
      soilPrompt: 'نوع التربة',
      climatePrompt: 'الموسم / المناخ',
      askPlaceholder: 'اكتب سؤالك الزراعي هنا...',
      sendBtn: 'إرسال الاستشارة',
      disclaimer: 'الإرشادات استشارية. يُرجى إجراء تحاليل مخبرية عند الحاجة.',
      quickPromptsTitle: 'أسئلة شائعة',
      saveToDashboard: 'حفظ في اللوحة',
      copied: 'تم النسخ!',
    },
    soil: {
      title: 'مركز ذكاء التربة',
      subtitle: 'تشخيص دقيق للحموضة (pH)، النيتروجين، الفوسفور، البوتاسيوم والملوحة.',
      modeLab: 'تقرير مخبري معتمد',
      modeEstimate: 'حساس حقلي / تقديري',
      ph: 'درجة حموضة التربة (pH)',
      nitrogen: 'النيتروجين (N) [ملغ/كغ]',
      phosphorus: 'الفوسفور (P) [ملغ/كغ]',
      potassium: 'البوتاسيوم (K) [ملغ/كغ]',
      organicMatter: 'المادة العضوية [%]',
      moisture: 'رطوبة التربة [%]',
      texture: 'قوام التربة',
      salinity: 'الملوحة (EC) [ديسيسيمنز/م]',
      analyzeBtn: 'تحليل التربة بالذكاء الاصطناعي',
      analyzing: 'جاري التقييم...',
      soilHealthScore: 'مؤشر صحة التربة',
      status: 'الحالة الحالية',
      limitingFactors: 'العوامل المحددة للخصوبة',
      amendmentPlan: 'خطة استصلاح التربة والتسميد',
      saveRecord: 'حفظ التقرير',
      historicalRecords: 'سجل التحاليل السابقة',
      labDisclaimer: 'يتم التمييز بوضوح بين البيانات المخبرية والتقديرات الميدانية.',
    },
    cropDoctor: {
      title: 'طبيب المحاصيل الذكي',
      subtitle: 'تشخيص أمراض النبات ونقص العناصر عبر صور الأوراق.',
      uploadInstructions: 'ارفع صورة واضحة للورقة أو الساق أو الثمرة المصابة',
      choosePhoto: 'اختيار صورة',
      orSample: 'أو جرّب حالة نموذجية:',
      diagnoseBtn: 'بدء التشخيص',
      diagnosing: 'جاري فحص الأعراض...',
      conditionFound: 'التشخيص الأولي',
      confidence: 'نسبة الدقة',
      symptoms: 'الأعراض الظاهرة',
      causes: 'الأسباب المحتملة',
      safeSteps: 'خطوات العلاج الحيوية والآمنة',
      prevention: 'إجراءات الوقاية',
      expertAdvice: 'متى تتصل بخبير معتمد؟',
      scientificDisclaimer:
        'تنبيه: التحليل البصري هو فحص أولي وليس بديلاً عن الفحص المخبري الدقيق.',
    },
    irrigation: {
      title: 'نظام الري الذكي',
      subtitle: 'حساب دقيق للاحتياج المائي وفق نموذج الفاو-56.',
      cropSelect: 'اختر المحصول',
      stageSelect: 'مرحلة النمو',
      soilSelect: 'قوام التربة',
      moistureInput: 'الرطوبة الحالية (%)',
      tempInput: 'متوسط الحرارة (°م)',
      rainInput: 'الأمطار المتوقعة (ملم)',
      methodSelect: 'طريقة الري',
      calculateBtn: 'حساب الاحتياج المائي',
      dailyNeed: 'الاحتياج اليومي',
      weeklyVolume: 'الحجم الأسبوعي (م³/هكتار)',
      scheduleAdvice: 'جدول وفترات الري',
      efficiencyRating: 'كفاءة الاستخدام',
    },
    crops: {
      title: 'المكتبة الزراعية العالمية',
      subtitle: 'دليل شامل لزراعة القمح، القطن، الأرز، الذرة، الطماطم وغيرها.',
      searchPlaceholder: 'ابحث عن محصول بالاسم أو الفئة...',
      filterAll: 'جميع المحاصيل',
      seasons: 'مواسم الزراعة والحصاد',
      climateReq: 'المتطلبات المناخية',
      soilReq: 'متطلبات التربة',
      irrigationGuide: 'دليل الري',
      nutritionFert: 'برنامج التسميد',
      pestDisease: 'إدارة الآفات والأمراض',
      harvestGuide: 'الحصاد ومعاملات ما بعده',
      regionalAdapt: 'التكيف المناخي الإقليمي',
    },
    weather: {
      title: 'الطقس الزراعي العالمي',
      subtitle: 'تنبؤات دقيقة، تحذيرات الصقيع، الإجهاد الحراري وأوقات الرش.',
      searchCity: 'اكتب اسم المدينة أو المنطقة...',
      searchBtn: 'تحديث الطقس',
      currentTemp: 'درجة الحرارة الحالية',
      humidity: 'الرطوبة النسبية',
      wind: 'سرعة الرياح',
      rain: 'كمية الأمطار',
      forecast7Days: 'توقعات 7 أيام للمزارع',
      soilTemp: 'حرارة سطح التربة',
      alertsTitle: 'الإنذارات الزراعية',
      sprayWindow: 'أوقات ملائمة لرش المبيدات',
      frostAlert: 'خطر الصقيع',
      heatStress: 'خطر الإجهاد الحراري',
    },
    dashboard: {
      title: 'لوحة إدارة المزرعة',
      subtitle: 'تابع حقولك، واحفظ تحاليل التربة، وسجل بيانات الحصاد.',
      farmerName: 'اسم المزارع',
      farmLocation: 'موقع المزرعة',
      totalArea: 'المساحة الكلية (هكتار)',
      activeFields: 'الحقول النشطة',
      soilIndex: 'متوسط صحة التربة',
      waterScore: 'كفاءة المياه',
      yieldEstimate: 'الإنتاجية المتوقعة',
      fieldsTitle: 'الحقول والقطع الزراعية',
      addField: 'إضافة حقل جديد',
      harvestLogTitle: 'سجل الحصاد والإنتاج',
      addHarvest: 'تسجيل حصاد',
      savedAdviceTitle: 'التوصيات المحفوظة',
      exportData: 'تصدير البيانات (JSON)',
    },
    footer: {
      brand: 'AgroYordam AI',
      founderLine: 'المؤسس: إيرالييف محمد جان',
      sloganLine: 'زراعة ذكية. تربة أفضل. إنتاجية أعلى.',
      quickLinks: 'الأقسام',
      rights: 'جميع الحقوق محفوظة. المنصة الزراعية الذكية العالمية.',
    },
  },
  es: {
    appName: 'AgroYordam AI',
    slogan: 'Agricultura Inteligente. Mejor Suelo. Mayor Rendimiento.',
    uzbekSlogan: 'Aqlli qishloq xo‘jaligi. Sog‘lom tuproq. Yuqori hosildorlik.',
    founderName: 'Eraliyev Muhammadjon',
    founderRole: 'Fundador y Creador de AgroYordam AI',
    founderDescription:
      'Eraliyev Muhammadjon es el fundador y creador de AgroYordam AI. Inició este proyecto con la visión de combinar la inteligencia artificial y las tecnologías agrícolas modernas para ayudar a los agricultores a mejorar la productividad del suelo, cultivar cosechas más sanas y construir un futuro agrícola más sostenible.',
    nav: {
      home: 'Inicio',
      about: 'Sobre Nosotros',
      agronomist: 'Agrónomo AI',
      soil: 'Inteligencia de Suelo',
      cropDoctor: 'Doctor de Cultivos',
      irrigation: 'Riego Inteligente',
      crops: 'Biblioteca de Cultivos',
      weather: 'Clima',
      dashboard: 'Panel Agrícola',
      knowledge: 'Centro de Conocimiento',
      contact: 'Contacto',
      admin: 'Panel de Control',
      privacy: 'Política de Privacidad',
      terms: 'Términos de Servicio',
    },
    welcome: {
      greeting: '¡Bienvenido a AgroYordam AI!',
      introTitle: 'Inteligencia Agrícola Global',
      introText:
        'AgroYordam AI es una plataforma agrícola inteligente diseñada para ayudar a los agricultores a mejorar la salud del suelo, aumentar la productividad de los cultivos y tomar decisiones más inteligentes.',
      missionLead:
        'Nuestra misión es hacer accesible el conocimiento agrícola y las tecnologías inteligentes a todos.',
      exploreBtn: 'Explorar Plataforma',
      aboutBtn: 'Sobre Nosotros',
      dontShowAgain: 'No mostrar automáticamente esta introducción',
      close: 'Cerrar',
    },
    about: {
      heroTitle: 'Inteligencia Agrícola Internacional',
      heroSubtitle:
        'Uniendo ciencia de datos y agronomía para agricultores de todo el mundo.',
      whatIsTitle: '¿Qué es AgroYordam AI?',
      whatIsText:
        'Una plataforma de agricultura de precisión que integra IA, meteorología y nutrición de suelos.',
      whyCreatedTitle: '¿Por qué fue creada?',
      whyCreatedText:
        'Para combatir la degradación del suelo, el desperdicio de agua y las pérdidas por plagas con ciencia accesible.',
      problemsTitle: 'Problemas que resolvemos',
      problem1: 'Degradación y Salinidad del Suelo',
      problem1Desc: 'Diagnóstico de pH, materia orgánica y recuperación de nutrientes.',
      problem2: 'Uso Ineficiente de Fertilizantes',
      problem2Desc: 'Cálculo de balances NPK precisos sin acidificación.',
      problem3: 'Brotes de Enfermedades y Plagas',
      problem3Desc: 'Detección visual temprana mediante visión artificial.',
      problem4: 'Escasez y Desperdicio de Agua',
      problem4Desc: 'Modelos de evapotranspiración FAO-56 para optimizar el riego.',
      howAiTitle: '¿Cómo apoya la IA a la agricultura?',
      howAiText:
        'Analizando matrices de suelo, imágenes de hojas y modelos climáticos para recomendaciones a medida.',
      whoCanUseTitle: '¿Quién puede usar la plataforma?',
      who1: 'Pequeños Agricultores y Horticultores',
      who2: 'Empresas Agrícolas y Cooperativas',
      who3: 'Agrónomos y Consultores de Suelos',
      who4: 'Universidades y Centros de Extensión',
      futureGoalsTitle: 'Metas Futuras',
      futureGoalsText: 'Integración con sensores de campo IoT y mapas globales de suelo.',
      mission: 'MISIÓN',
      missionDesc: 'Hacer accesibles el conocimiento agrícola y las tecnologías inteligentes en todo el mundo.',
      vision: 'VISIÓN',
      visionDesc: 'Un futuro donde cada agricultor use tecnología moderna para cuidar el suelo y mejorar la productividad.',
      values: 'VALORES',
      valuesList: [
        'Innovación',
        'Sostenibilidad',
        'Educación',
        'Accesibilidad',
        'Desarrollo Agrícola',
        'Responsabilidad Ambiental',
      ],
      founderTitle: 'Perfil del Fundador',
      founderVision:
        'Combinar inteligencia artificial y tecnologías agrícolas para mejorar el suelo y el futuro agrícola.',
      founderPhotoUpload: 'Subir Foto',
    },
    agronomist: {
      title: 'Consultoría con Agrónomo AI',
      subtitle: 'Respuestas agronómicas precisas adaptadas a su suelo y clima.',
      locationPrompt: 'Ubicación / País',
      cropPrompt: 'Cultivo',
      soilPrompt: 'Tipo de Suelo',
      climatePrompt: 'Temporada / Clima',
      askPlaceholder: 'Escriba su consulta agrícola...',
      sendBtn: 'Enviar Consulta',
      disclaimer: 'Orientación consultiva. Verifique con análisis de laboratorio certificados.',
      quickPromptsTitle: 'Preguntas Frecuentes',
      saveToDashboard: 'Guardar en Panel',
      copied: '¡Copiado!',
    },
    soil: {
      title: 'Inteligencia de Suelo',
      subtitle: 'Evaluación de pH, nitrógeno, fósforo, potasio, humus y salinidad.',
      modeLab: 'Análisis de Laboratorio',
      modeEstimate: 'Sensor de Campo / Estimación',
      ph: 'pH del Suelo',
      nitrogen: 'Nitrógeno (N) [mg/kg]',
      phosphorus: 'Fósforo (P) [mg/kg]',
      potassium: 'Potasio (K) [mg/kg]',
      organicMatter: 'Materia Orgánica [%]',
      moisture: 'Humedad [%]',
      texture: 'Textura del Suelo',
      salinity: 'Salinidad (EC) [dS/m]',
      analyzeBtn: 'Analizar Suelo con IA',
      analyzing: 'Evaluando suelo...',
      soilHealthScore: 'Índice de Salud del Suelo',
      status: 'Estado',
      limitingFactors: 'Factores Limitantes',
      amendmentPlan: 'Plan de Enmiendas y Fertilización',
      saveRecord: 'Guardar Registro',
      historicalRecords: 'Historial de Análisis',
      labDisclaimer: 'Distingue claramente datos de laboratorio certificados de estimaciones.',
    },
    cropDoctor: {
      title: 'Doctor de Cultivos AI',
      subtitle: 'Diagnóstico de patologías vegetales a través de fotografías de hojas.',
      uploadInstructions: 'Suba una foto nítida de la hoja o fruto afectado',
      choosePhoto: 'Seleccionar Foto',
      orSample: 'O pruebe un caso de muestra:',
      diagnoseBtn: 'Diagnosticar',
      diagnosing: 'Analizando síntomas...',
      conditionFound: 'Condición Detectada',
      confidence: 'Nivel de Confianza',
      symptoms: 'Síntomas Visibles',
      causes: 'Causas Probables',
      safeSteps: 'Remediación Biológica y Cultural Segura',
      prevention: 'Medidas Preventivas',
      expertAdvice: 'Cuándo Consultar a un Especialista',
      scientificDisclaimer:
        'AVISO: El análisis visual por IA es una guía inicial. No sustituye un diagnóstico de laboratorio.',
    },
    irrigation: {
      title: 'Planificador de Riego Inteligente',
      subtitle: 'Cálculo de lámina de riego según FAO-56 y déficit hídrico.',
      cropSelect: 'Seleccione Cultivo',
      stageSelect: 'Etapa de Desarrollo',
      soilSelect: 'Textura del Suelo',
      moistureInput: 'Humedad Actual (%)',
      tempInput: 'Temperatura Media (°C)',
      rainInput: 'Lluvia Prevista (mm)',
      methodSelect: 'Método de Riego',
      calculateBtn: 'Calcular Demanda Hídrica',
      dailyNeed: 'Necesidad Diaria',
      weeklyVolume: 'Volumen Semanal (m³/ha)',
      scheduleAdvice: 'Recomendación de Riego',
      efficiencyRating: 'Eficiencia de Aplicación',
    },
    crops: {
      title: 'Biblioteca Global de Cultivos',
      subtitle: 'Manual agronómico de trigo, algodón, maíz, arroz, tomate y más.',
      searchPlaceholder: 'Buscar cultivo...',
      filterAll: 'Todos los Cultivos',
      seasons: 'Siembra y Cosecha',
      climateReq: 'Requisitos Climáticos',
      soilReq: 'Requisitos de Suelo',
      irrigationGuide: 'Régimen de Riego',
      nutritionFert: 'Nutrición y NPK',
      pestDisease: 'Plagas y Enfermedades',
      harvestGuide: 'Cosecha y Manejo',
      regionalAdapt: 'Adaptación Regional',
    },
    weather: {
      title: 'Meteorología Agrícola',
      subtitle: 'Pronósticos en tiempo real, alertas de heladas, estrés térmico y ventanas de fumigación.',
      searchCity: 'Ciudad o región...',
      searchBtn: 'Actualizar Clima',
      currentTemp: 'Temperatura Actual',
      humidity: 'Humedad Relativa',
      wind: 'Velocidad del Viento',
      rain: 'Precipitación',
      forecast7Days: 'Pronóstico de 7 Días',
      soilTemp: 'Temperatura Superficial del Suelo',
      alertsTitle: 'Alertas de Riesgo Agrícola',
      sprayWindow: 'Condiciones de Fumigación',
      frostAlert: 'Riesgo de Heladas',
      heatStress: 'Estrés por Calor',
    },
    dashboard: {
      title: 'Panel del Productor',
      subtitle: 'Gestione parcelas, monitoree análisis de suelo y registre cosechas.',
      farmerName: 'Nombre del Agricultor',
      farmLocation: 'Ubicación de la Finca',
      totalArea: 'Superficie Total (ha)',
      activeFields: 'Parcelas Activas',
      soilIndex: 'Salud Promedio del Suelo',
      waterScore: 'Eficiencia Hídrica',
      yieldEstimate: 'Rendimiento Esperado',
      fieldsTitle: 'Campos y Lotes',
      addField: 'Agregar Campo',
      harvestLogTitle: 'Historial de Cosecha',
      addHarvest: 'Registrar Cosecha',
      savedAdviceTitle: 'Recomendaciones AI Guardadas',
      exportData: 'Exportar Datos (JSON)',
    },
    footer: {
      brand: 'AgroYordam AI',
      founderLine: 'Fundador: Eraliyev Muhammadjon',
      sloganLine: 'Agricultura Inteligente. Mejor Suelo. Mayor Rendimiento.',
      quickLinks: 'Enlaces',
      rights: 'Todos los derechos reservados. Plataforma Agrícola Global.',
    },
  },
  de: {
    appName: 'AgroYordam AI',
    slogan: 'Intelligente Landwirtschaft. Besserer Boden. Höhere Erträge.',
    uzbekSlogan: 'Aqlli qishloq xo‘jaligi. Sog‘lom tuproq. Yuqori hosildorlik.',
    founderName: 'Eraliyev Muhammadjon',
    founderRole: 'Gründer und Schöpfer von AgroYordam AI',
    founderDescription:
      'Eraliyev Muhammadjon ist der Gründer und Schöpfer von AgroYordam AI. Er initiierte dieses Projekt mit der Vision, künstliche Intelligenz und moderne Agrartechnologien zu verbinden, um Landwirten zu helfen, die Bodenfruchtbarkeit zu verbessern, gesündere Pflanzen anzubauen und eine nachhaltigere landwirtschaftliche Zukunft aufzubauen.',
    nav: {
      home: 'Startseite',
      about: 'Über uns',
      agronomist: 'KI-Agronom',
      soil: 'Boden-Intelligenz',
      cropDoctor: 'Pflanzen-Doktor',
      irrigation: 'Smarte Bewässerung',
      crops: 'Pflanzen-Bibliothek',
      weather: 'Wetter',
      dashboard: 'Betriebs-Dashboard',
      knowledge: 'Wissenszentrum',
      contact: 'Kontakt',
      admin: 'Admin-Bereich',
      privacy: 'Datenschutz',
      terms: 'Nutzungsbedingungen',
    },
    welcome: {
      greeting: 'Willkommen bei AgroYordam AI!',
      introTitle: 'Intelligente globale Agrarplattform',
      introText:
        'AgroYordam AI ist eine intelligente Plattform, die Landwirten hilft, die Bodengesundheit zu verbessern, Ernteerträge zu steigern und fundierte Entscheidungen zu treffen.',
      missionLead:
        'Unsere Mission ist es, modernes agronomisches Wissen und smarte Technologien weltweit zugänglich zu machen.',
      exploreBtn: 'Plattform erkunden',
      aboutBtn: 'Über uns',
      dontShowAgain: 'Diese Einführung nicht mehr anzeigen',
      close: 'Schließen',
    },
    about: {
      heroTitle: 'Internationale Agrar-Intelligenz',
      heroSubtitle:
        'Verbindung von Datenwissenschaft und Bodenbiologie für Landwirte weltweit.',
      whatIsTitle: 'Was ist AgroYordam AI?',
      whatIsText:
        'Eine globale Plattform für Präzisionslandwirtschaft mit KI, Wettermodellen und Bodendiagnostik.',
      whyCreatedTitle: 'Warum wurde das Projekt gegründet?',
      whyCreatedText:
        'Bodendegradation, Nährstoffmangel und Wassernot erfordern moderne wissenschaftliche Unterstützung.',
      problemsTitle: 'Gelöste Kernprobleme',
      problem1: 'Bodendegradation & Versalzung',
      problem1Desc: 'Überwachung von pH-Werten und Humus zur Bodenregeneration.',
      problem2: 'Ungleichgewicht bei Düngemitteln',
      problem2Desc: 'Präzise NPK-Bedarfsberechnung ohne Umweltbelastung.',
      problem3: 'Pflanzenkrankheiten & Schädlinge',
      problem3Desc: 'Frühzeitige visuelle Diagnose durch Bilderkennung.',
      problem4: 'Wasserverschwendung',
      problem4Desc: 'FAO-56 Evapotranspirationsmodelle für ressourcenschonende Bewässerung.',
      howAiTitle: 'Wie KI der Landwirtschaft hilft',
      howAiText:
        'Erkennung komplexer Zusammenhänge zwischen Boden, Pflanze und Wetter für maßgeschneiderte Empfehlungen.',
      whoCanUseTitle: 'Für wen ist die Plattform?',
      who1: 'Familienbetriebe und Gemüsegärtner',
      who2: 'Großbetriebe und Genossenschaften',
      who3: 'Agronomen und Bodenkundler',
      who4: 'Universitäten und Forschungseinrichtungen',
      futureGoalsTitle: 'Zukunftsziele',
      futureGoalsText: 'Integration von Feldsensoren und weltweite Anwendergemeinschaft.',
      mission: 'MISSION',
      missionDesc: 'Modernes landwirtschaftliches Wissen und Technologien weltweit zugänglich machen.',
      vision: 'VISION',
      visionDesc: 'Eine Zukunft, in der jeder Landwirt Technologie nutzt, um Böden zu schützen und Erträge zu steigern.',
      values: 'WERTE',
      valuesList: [
        'Innovation',
        'Nachhaltigkeit',
        'Bildung',
        'Zugänglichkeit',
        'Landwirtschaftliche Entwicklung',
        'Umweltverantwortung',
      ],
      founderTitle: 'Profil des Gründers',
      founderVision:
        'Verbindung von KI und Agrartechnologie für fruchtbare Böden und nachhaltige Landwirtschaft.',
      founderPhotoUpload: 'Foto hochladen',
    },
    agronomist: {
      title: 'Beratung mit dem KI-Agronomen',
      subtitle: 'Wissenschaftliche Empfehlungen angepasst an Standort, Boden und Kultur.',
      locationPrompt: 'Standort / Land',
      cropPrompt: 'Kulturart',
      soilPrompt: 'Bodenart',
      climatePrompt: 'Jahreszeit / Klima',
      askPlaceholder: 'Stellen Sie Ihre Frage...',
      sendBtn: 'Frage stellen',
      disclaimer: 'Hinweise sind beratend. Bei Bedarf Laboranalysen durchführen.',
      quickPromptsTitle: 'Häufige Fragen',
      saveToDashboard: 'Im Dashboard speichern',
      copied: 'Kopiert!',
    },
    soil: {
      title: 'Boden-Intelligenz-Zentrum',
      subtitle: 'Diagnostik von pH-Wert, Stickstoff, Phosphor, Kalium, Humus und Salinität.',
      modeLab: 'Laborbericht',
      modeEstimate: 'Feldsensor / Schätzung',
      ph: 'Boden-pH-Wert',
      nitrogen: 'Stickstoff (N) [mg/kg]',
      phosphorus: 'Phosphor (P) [mg/kg]',
      potassium: 'Kalium (K) [mg/kg]',
      organicMatter: 'Organische Substanz / Humus [%]',
      moisture: 'Bodenfeuchte [%]',
      texture: 'Bodenart / Textur',
      salinity: 'Salzgehalt (EC) [dS/m]',
      analyzeBtn: 'Boden analysieren',
      analyzing: 'Boden wird analysiert...',
      soilHealthScore: 'Bodengesundheits-Index',
      status: 'Status',
      limitingFactors: 'Limitierende Faktoren',
      amendmentPlan: 'Dünge- und Verbesserungsplan',
      saveRecord: 'Datensatz speichern',
      historicalRecords: 'Bisherige Analysen',
      labDisclaimer: 'Klare Unterscheidung zwischen zertifizierten Labordaten und Schätzwerten.',
    },
    cropDoctor: {
      title: 'KI-Pflanzen-Doktor',
      subtitle: 'Erkennung von Pflanzenkrankheiten anhand von Fotos.',
      uploadInstructions: 'Laden Sie ein klares Foto des betroffenen Blattes oder Pflanzenteils hoch',
      choosePhoto: 'Foto auswählen',
      orSample: 'Oder Beispielfall testen:',
      diagnoseBtn: 'Diagnose starten',
      diagnosing: 'Symptome werden analysiert...',
      conditionFound: 'Erkannter Zustand',
      confidence: 'Sicherheitsgrad',
      symptoms: 'Sichtbare Symptome',
      causes: 'Wahrscheinliche Ursachen',
      safeSteps: 'Sichere biologische Maßnahmen',
      prevention: 'Prävention',
      expertAdvice: 'Wann ein Experte konsultiert werden sollte',
      scientificDisclaimer:
        'HINWEIS: Die visuelle KI-Diagnose dient zur Orientierung und ersetzt kein Labor.',
    },
    irrigation: {
      title: 'Smarte Bewässerungsplanung',
      subtitle: 'Bedarfsberechnung nach FAO-56 und Bodenfeuchtedefizit.',
      cropSelect: 'Kultur wählen',
      stageSelect: 'Wachstumsphase',
      soilSelect: 'Bodenart',
      moistureInput: 'Aktuelle Feuchte (%)',
      tempInput: 'Durchschnittstemperatur (°C)',
      rainInput: 'Erwarteter Regen (mm)',
      methodSelect: 'Bewässerungsmethode',
      calculateBtn: 'Wasserbedarf berechnen',
      dailyNeed: 'Täglicher Bedarf',
      weeklyVolume: 'Wöchentliches Volumen (m³/ha)',
      scheduleAdvice: 'Bewässerungsintervall',
      efficiencyRating: 'Effizienzgrad',
    },
    crops: {
      title: 'Globale Pflanzen-Bibliothek',
      subtitle: 'Fachwissen zu Weizen, Baumwolle, Mais, Reis, Tomaten und mehr.',
      searchPlaceholder: 'Pflanze suchen...',
      filterAll: 'Alle Pflanzen',
      seasons: 'Aussaat & Ernte',
      climateReq: 'Klimaanforderungen',
      soilReq: 'Bodenansprüche',
      irrigationGuide: 'Bewässerungsführung',
      nutritionFert: 'Nährstoffbedarf & NPK',
      pestDisease: 'Schadbilder & Schutz',
      harvestGuide: 'Ernte & Lagerung',
      regionalAdapt: 'Regionale Anpassung',
    },
    weather: {
      title: 'Agrar-Wetter',
      subtitle: 'Echtzeit-Wetter, Frostwarnungen, Hitzestress und Spritzfenster.',
      searchCity: 'Stadt oder Region eingeben...',
      searchBtn: 'Wetter aktualisieren',
      currentTemp: 'Aktuelle Temperatur',
      humidity: 'Luftfeuchtigkeit',
      wind: 'Windgeschwindigkeit',
      rain: 'Niederschlag',
      forecast7Days: '7-Tage-Agrarprognose',
      soilTemp: 'Oberflächentemperatur des Bodens',
      alertsTitle: 'Agrar-Warnungen',
      sprayWindow: 'Spritzfenster für Pflanzenschutz',
      frostAlert: 'Frostgefahr',
      heatStress: 'Hitzestress-Risiko',
    },
    dashboard: {
      title: 'Betriebsüberwachung',
      subtitle: 'Verwalten Sie Flächen, Bodenanalysen und Erntedaten.',
      farmerName: 'Name des Landwirts',
      farmLocation: 'Standort des Betriebs',
      totalArea: 'Gesamtfläche (Hektar)',
      activeFields: 'Aktive Schläge',
      soilIndex: 'Ø Bodengesundheit',
      waterScore: 'Wassereffizienz',
      yieldEstimate: 'Ertragserwartung',
      fieldsTitle: 'Schläge & Parzellen',
      addField: 'Schlag hinzufügen',
      harvestLogTitle: 'Ernteergebnisse',
      addHarvest: 'Ernte eintragen',
      savedAdviceTitle: 'Gespeicherte KI-Empfehlungen',
      exportData: 'Daten exportieren (JSON)',
    },
    footer: {
      brand: 'AgroYordam AI',
      founderLine: 'Gründer: Eraliyev Muhammadjon',
      sloganLine: 'Intelligente Landwirtschaft. Besserer Boden. Höhere Erträge.',
      quickLinks: 'Navigation',
      rights: 'Alle Rechte vorbehalten. Globale Agrartechnologie-Plattform.',
    },
  },
  fr: {
    appName: 'AgroYordam AI',
    slogan: 'Agriculture Intelligente. Meilleur Sol. Rendements Supérieurs.',
    uzbekSlogan: 'Aqlli qishloq xo‘jaligi. Sog‘lom tuproq. Yuqori hosildorlik.',
    founderName: 'Eraliyev Muhammadjon',
    founderRole: 'Fondateur et Créateur d’AgroYordam AI',
    founderDescription:
      'Eraliyev Muhammadjon est le fondateur et créateur d’AgroYordam AI. Il a initié ce projet avec la vision de combiner l’intelligence artificielle et les technologies agricoles modernes pour aider les agriculteurs à améliorer la fertilité des sols, produire des récoltes plus saines et bâtir un avenir agricole durable.',
    nav: {
      home: 'Accueil',
      about: 'À Propos',
      agronomist: 'Agronome IA',
      soil: 'Intelligence des Sols',
      cropDoctor: 'Docteur des Plantes',
      irrigation: 'Irrigation Intelligente',
      crops: 'Encyclopédie des Cultures',
      weather: 'Météo',
      dashboard: 'Tableau de Bord',
      knowledge: 'Centre de Connaissances',
      contact: 'Contact',
      admin: 'Administration',
      privacy: 'Politique de Confidentialité',
      terms: 'Conditions d’Utilisation',
    },
    welcome: {
      greeting: 'Bienvenue sur AgroYordam AI !',
      introTitle: 'Plateforme Agricole Intelligente Mondiale',
      introText:
        'AgroYordam AI est une plateforme agricole intelligente conçue pour aider les agriculteurs à améliorer la santé des sols, augmenter les rendements et prendre de meilleures décisions.',
      missionLead:
        'Notre mission est de rendre le savoir agricole moderne et les technologies intelligentes accessibles à tous.',
      exploreBtn: 'Explorer la Plateforme',
      aboutBtn: 'À Propos',
      dontShowAgain: 'Ne plus afficher automatiquement cette introduction',
      close: 'Fermer',
    },
    about: {
      heroTitle: 'Intelligence Agricole Internationale',
      heroSubtitle:
        'Allier intelligence artificielle et agronomie pour soutenir les producteurs du monde entier.',
      whatIsTitle: 'Qu’est-ce qu’AgroYordam AI ?',
      whatIsText:
        'Une plateforme d’agriculture de précision intégrant IA, météorologie et fertilité des sols.',
      whyCreatedTitle: 'Pourquoi ce projet a-t-il été créé ?',
      whyCreatedText:
        'Pour contrer la dégradation des sols, la salinisation et la sécheresse grâce à des outils scientifiques accessibles.',
      problemsTitle: 'Les problèmes que nous résolvons',
      problem1: 'Dégradation et Salinisation des Sols',
      problem1Desc: 'Contrôle du pH et de la matière organique pour restaurer la fertilité.',
      problem2: 'Application Inadéquate des Engrais',
      problem2Desc: 'Calculs d’équilibres N-P-K précis sans risque d’acidification.',
      problem3: 'Maladies et Ravageurs',
      problem3Desc: 'Diagnostic visuel précoce par vision assistée par ordinateur.',
      problem4: 'Gaspillage de l’Eau',
      problem4Desc: 'Modèles d’évapotranspiration FAO-56 pour une irrigation optimisée.',
      howAiTitle: 'Comment l’IA soutient l’agriculture ?',
      howAiText:
        'Traitement des données de sols, d’images végétales et météo pour des conseils sur mesure.',
      whoCanUseTitle: 'Pour qui est conçue la plateforme ?',
      who1: 'Petits Exploitants et Jardiniers',
      who2: 'Exploitations Commerciales et Coopératives',
      who3: 'Agronomes et Conseillers de Sols',
      who4: 'Universités et Organismes de Recherche',
      futureGoalsTitle: 'Objectifs Futurs',
      futureGoalsText: 'Intégration de capteurs de champ et communauté agricole mondiale.',
      mission: 'MISSION',
      missionDesc: 'Rendre le savoir agronomique moderne et les technologies intelligentes accessibles dans le monde entier.',
      vision: 'VISION',
      visionDesc: 'Un avenir où chaque agriculteur utilise les technologies modernes pour protéger les sols et produire mieux.',
      values: 'VALEURS',
      valuesList: [
        'Innovation',
        'Durabilité',
        'Éducation',
        'Accessibilité',
        'Développement Agricole',
        'Responsabilité Environnementale',
      ],
      founderTitle: 'Profil du Fondateur',
      founderVision:
        'Allier intelligence artificielle et technologies agricoles pour des sols fertiles et un avenir durable.',
      founderPhotoUpload: 'Téléverser une photo',
    },
    agronomist: {
      title: 'Consultation avec l’Agronome IA',
      subtitle: 'Recommandations agronomiques adaptées à votre zone, sol et culture.',
      locationPrompt: 'Localisation / Pays',
      cropPrompt: 'Culture',
      soilPrompt: 'Type de Sol',
      climatePrompt: 'Saison / Climat',
      askPlaceholder: 'Posez votre question agronomique...',
      sendBtn: 'Consulter',
      disclaimer: 'Conseils à titre indicatif. Compléter par des analyses de laboratoire si nécessaire.',
      quickPromptsTitle: 'Questions Fréquentes',
      saveToDashboard: 'Enregistrer dans le tableau de bord',
      copied: 'Copié !',
    },
    soil: {
      title: 'Intelligence des Sols',
      subtitle: 'Diagnostic complet du pH, de l’azote, du phosphore, du potassium et de la salinité.',
      modeLab: 'Rapport de Laboratoire',
      modeEstimate: 'Capteur de Terrain / Estimation',
      ph: 'pH du Sol',
      nitrogen: 'Azote (N) [mg/kg]',
      phosphorus: 'Phosphore (P) [mg/kg]',
      potassium: 'Potassium (K) [mg/kg]',
      organicMatter: 'Matière Organique / Humus [%]',
      moisture: 'Humidité du Sol [%]',
      texture: 'Texture du Sol',
      salinity: 'Salinité (EC) [dS/m]',
      analyzeBtn: 'Analyser le Sol',
      analyzing: 'Analyse en cours...',
      soilHealthScore: 'Indice de Santé du Sol',
      status: 'Statut',
      limitingFactors: 'Facteurs Limitants',
      amendmentPlan: 'Plan d’Amendement et Fertilisation',
      saveRecord: 'Enregistrer l’analyse',
      historicalRecords: 'Analyses Précédentes',
      labDisclaimer: 'Différencie clairement les données certifiées de laboratoire des estimations.',
    },
    cropDoctor: {
      title: 'Docteur des Plantes IA',
      subtitle: 'Identification des maladies végétales à partir de photos de feuilles.',
      uploadInstructions: 'Téléversez une photo nette de la feuille ou du fruit malade',
      choosePhoto: 'Choisir une photo',
      orSample: 'Ou tester un exemple :',
      diagnoseBtn: 'Lancer le diagnostic',
      diagnosing: 'Analyse des symptômes...',
      conditionFound: 'État Identifié',
      confidence: 'Niveau de Confiance',
      symptoms: 'Symptômes Visibles',
      causes: 'Causes Probables',
      safeSteps: 'Remèdes Biologiques et Culturaux',
      prevention: 'Mesures Préventives',
      expertAdvice: 'Quand Contacter un Expert ?',
      scientificDisclaimer:
        'ATTENTION : L’analyse visuelle par IA est une aide indicative, pas un bio-essai de laboratoire.',
    },
    irrigation: {
      title: 'Planificateur d’Irrigation',
      subtitle: 'Optimisation de la dose d’irrigation selon les normes FAO-56.',
      cropSelect: 'Sélectionner la Culture',
      stageSelect: 'Stade Végétatif',
      soilSelect: 'Texture du Sol',
      moistureInput: 'Humidité Actuelle (%)',
      tempInput: 'Température Moyenne (°C)',
      rainInput: 'Pluie Prévue (mm)',
      methodSelect: 'Méthode d’Irrigation',
      calculateBtn: 'Calculer les Besoins en Eau',
      dailyNeed: 'Besoin Journalier',
      weeklyVolume: 'Volume Hebdomadaire (m³/ha)',
      scheduleAdvice: 'Conseil de Calendrier',
      efficiencyRating: 'Indice d’Efficacité',
    },
    crops: {
      title: 'Encyclopédie Mondiale des Cultures',
      subtitle: 'Guide agronomique complet : blé, coton, riz, maïs, tomates et plus.',
      searchPlaceholder: 'Rechercher une culture...',
      filterAll: 'Toutes les Cultures',
      seasons: 'Semis & Récolte',
      climateReq: 'Besoins Climatiques',
      soilReq: 'Exigences du Sol',
      irrigationGuide: 'Régime d’Irrigation',
      nutritionFert: 'Nutrition & NPK',
      pestDisease: 'Ravageurs et Maladies',
      harvestGuide: 'Récolte & Conservation',
      regionalAdapt: 'Adaptation Régionale',
    },
    weather: {
      title: 'Météorologie Agricole',
      subtitle: 'Prévisions en temps réel, risques de gel, stress thermique et fenêtres de pulvérisation.',
      searchCity: 'Entrer une ville ou région...',
      searchBtn: 'Mettre à jour la météo',
      currentTemp: 'Température Actuelle',
      humidity: 'Humidité Relative',
      wind: 'Vitesse du Vent',
      rain: 'Précipitations',
      forecast7Days: 'Prévisions Agricoles sur 7 Jours',
      soilTemp: 'Température du Sol en Surface',
      alertsTitle: 'Alertes de Risques Agricoles',
      sprayWindow: 'Fenêtre de Traitement',
      frostAlert: 'Risque de Gel',
      heatStress: 'Risque de Stress Thermique',
    },
    dashboard: {
      title: 'Tableau de Bord Agricole',
      subtitle: 'Gérez vos parcelles, suivez les analyses de sol et enregistrez vos récoltes.',
      farmerName: 'Nom de l’Agriculteur',
      farmLocation: 'Localisation de l’Exploitation',
      totalArea: 'Surface Totale (ha)',
      activeFields: 'Parcelles Actives',
      soilIndex: 'Santé Moyenne du Sol',
      waterScore: 'Efficacité Hydrique',
      yieldEstimate: 'Rendement Prévu',
      fieldsTitle: 'Parcelles et Champs',
      addField: 'Ajouter une Parcelle',
      harvestLogTitle: 'Historique des Récoltes',
      addHarvest: 'Enregistrer une Récolte',
      savedAdviceTitle: 'Conseils IA Enregistrés',
      exportData: 'Exporter les Données (JSON)',
    },
    footer: {
      brand: 'AgroYordam AI',
      founderLine: 'Fondateur: Eraliyev Muhammadjon',
      sloganLine: 'Agriculture Intelligente. Meilleur Sol. Rendements Supérieurs.',
      quickLinks: 'Navigation',
      rights: 'Tous droits réservés. Plateforme Mondiale d’Agrotechnologie.',
    },
  },
};
