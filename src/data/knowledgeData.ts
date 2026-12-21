import { KnowledgeArticle } from '../types';

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'soil-regeneration-guide',
    category: 'soil',
    date: '2026-03-15',
    readTimeMin: 7,
    author: 'AgroYordam Soil Science Group',
    tags: ['Soil Health', 'Organic Matter', 'Humus', 'Salinity'],
    title: {
      en: 'Complete Guide to Soil Health Restoration and Organic Humus Building',
      uz: 'Tuproq unumdorligini tiklash va organik gumus hosil qilish bo‘yicha to‘liq qo‘llanma',
      ru: 'Полное руководство по восстановлению плодородия почв и созданию гумуса',
      tr: 'Toprak Sağlığını Geri Kazanma ve Organik Humus Oluşturma Rehberi',
      ar: 'دليل استصلاح صحة التربة وبناء الدبال العضوي',
      es: 'Guía Completa para la Restauración del Suelo y Creación de Humus Orgánico',
      de: 'Leitfaden zur Regeneration der Bodengesundheit und zum Humusaufbau',
      fr: 'Guide Complet pour Restaurer la Santé des Sols et Créer de l’Humus',
    },
    summary: {
      en: 'Learn how to reverse soil degradation, remediate moderate salinity, and build long-term carbon humus reserves.',
      uz: 'Tuproq degradatsiyasini to‘xtatish, sho‘rlanishni kamaytirish va organik moddalarni ko‘paytirish sirlari.',
      ru: 'Практические методы борьбы с истощением почв, промывки солей и накопления стабильного гумуса.',
      tr: 'Toprak verimsizliğini durdurma, tuzluluğu giderme ve organik karbon rezervlerini artırma yöntemleri.',
      ar: 'تعلم كيفية استعادة خصوبة التربة المتدهورة ومعالجة الملوحة وزيادة المادة العضوية.',
      es: 'Aprenda a revertir la degradación del suelo, mitigar la salinidad y construir humus duradero.',
      de: 'Erfahren Sie, wie Sie Bodendegradation stoppen, Salze managen und Humus aufbauen.',
      fr: 'Découvrez comment inverser la dégradation des sols, gérer la salinité et enrichir le sol en carbone.',
    },
    content: {
      en: `### The Foundations of Soil Health

Soil is not just inert dirt; it is a living ecosystem containing billions of fungi, bacteria, and protozoa in every handful. Modern intensive tillage and excess inorganic salts often strip soil of its natural microbiological matrix.

#### 1. Rebuilding Soil Organic Matter (SOM)
- **Cover Cropping (Green Manure):** Plant hairy vetch, crimson clover, or rye between main cash crops. Terminate them at flowering and incorporate lightly or roller-crimp to build organic carbon.
- **Compost and Aged Manure:** Apply 15–25 tons per hectare of well-aerated thermophilic compost. This introduces humic substances that raise Cation Exchange Capacity (CEC).
- **Biochar Incorporation:** Biochar provides persistent porous microstructure for beneficial microbes and increases moisture retention in sandy soils by up to 28%.

#### 2. Managing Soil Salinity
- Ensure deep subsoil drainage before winter leaching irrigation.
- Utilize gypsum (calcium sulfate) on sodic soils (high exchangeable sodium percentage) to displace sodium ions into drainage channels with irrigation water.
- Plant salt-tolerant cover crops like barley or sweet clover to pull salts upward and shade the topsoil against evaporation.`,
      uz: `### Tuproq salomatligining ilmiy asoslari

Tuproq shunchaki chang yoki qum emas, balki milliardlab foydali bakteriya va zamburug‘lar yashaydigan jonli tizimdir. Mineral o‘g‘itlarning haddan ziyod qo‘llanilishi tuproq mikrobiotasini nobud qiladi.

#### 1. Organik moddalar (gumus)ni ko‘paytirish
- **Sideratlar (yashil o‘g‘itlar):** Asosiy ekinlar oralig‘ida xashaki no‘xat, vika yoki arpa ekib, gullash davrida yerga haydash chirindini keskin oshiradi.
- **Biohumus va kompost:** Gektariga 15-20 tonna yetilgan chirindi solish tuproqning nam ushlash xususiyatini 30% ga yaxshilaydi.
- **Bioko‘mir (biochar):** Tuproq strukturasini yaxshilaydi va mikroblar uchun doimiy boshpana beradi.

#### 2. Sho‘rlanishga qarshi kurash
- Qishki sho‘r yuvishdan oldin zovur va drenajlar tozalanganligiga ishonch hosil qiling.
- Sho‘r tuproqlarda gips qo‘llash orqali natriy ionlarini kaltsiy bilan almashtirish va suv orqali yuvib yuborish lozim.`,
      ru: `### Основы восстановления плодородия

Почва — это живой микробиологический комплекс. Чрезмерное применение хлористых солей и монокультура приводят к уплотнению плужной подошвы и потере гумуса.

#### 1. Накопление гумуса
- **Сидерация:** Посев вики, озимой ржи или клевера восстанавливает структуру почвы.
- **Органический компост:** Внесение 20 т/га зрелого компоста увеличивает емкость катионного обмена (ЕКО).
- **Мульчирование:** Предотвращает испарение капиллярной влаги и накопление солей на поверхности.`,
      tr: `### Toprak Sağlığının Temelleri
Toprak organik maddesini artırmak için örtü bitkileri, kompost ve biyokömür kullanımı büyük önem taşır. Tuzlu topraklarda kalsiyum sülfat (alçı) uygulaması ve drenaj kanallarının temizliği temel adımdır.`,
      ar: `### أسس صحة التربة واستصلاحها
إعادة بناء الدبال العضوي من خلال الأسمدة الخضراء والكمبوست المعتق. في الأراضي المالحة، يلزم تحسين شبكات الصرف واستخدام الجبس الزراعي لغسيل أملاح الصوديوم الضارة.`,
      es: `### Fundamentos de la Salud del Suelo
Aumente la materia orgánica con abonos verdes y compostaje. Para mitigar la salinidad, garantice el drenaje y utilice yeso agrícola para desplazar el sodio intercambiable.`,
      de: `### Grundlagen der Bodengesundheit
Humusaufbau durch Zwischenfrüchte und reifen Kompost. Bei versalzten Böden hilft eine kontrollierte Drainage und Gipsausbringung zur Natriumverdrängung.`,
      fr: `### Les Fondements de la Santé des Sols
Restaurer l'humus grâce aux engrais verts et au compost mûr. Pour les sols salins, optimiser le drainage et appliquer du gypse agricole.`,
    },
  },
  {
    id: 'smart-drip-irrigation-mastery',
    category: 'irrigation',
    date: '2026-03-22',
    readTimeMin: 6,
    author: 'AgroYordam Engineering Team',
    tags: ['Drip Irrigation', 'Water Efficiency', 'Fertigation', 'Sensors'],
    title: {
      en: 'Drip Irrigation & Fertigation Mastery: Saving 50% Water While Boosting Yields',
      uz: 'Tomchilatib sug‘orish va fertigatsiya sirlari: 50% suv tejab, hosilni oshirish',
      ru: 'Капельное орошение и фертигация: Экономия 50% воды при росте урожайности',
      tr: 'Damla Sulama ve Gübreleme Uzmanlığı: %50 Su Tasarrufu',
      ar: 'احتراف الري بالتنقيط والتسميد: توفير 50% من المياه وزيادة الإنتاج',
      es: 'Dominio del Riego por Goteo y Fertirrigación: Ahorre 50% de Agua',
      de: 'Meisterschaft in Tropfbewässerung und Fertigation: 50% Wasser sparen',
      fr: 'Maîtrise du Goutte-à-Goutte et Fertigation : Économiser 50% d’Eau',
    },
    summary: {
      en: 'Technical manual on emitter spacing, filtration, pressure regulation, and synchronized nutrient injection.',
      uz: 'Tomizgichlar oralig‘i, filtrlash tizimi, bosim regulyatorlari va o‘g‘itlarni suv bilan birga berish qoidalari.',
      ru: 'Инженерный расчет капельных линий, систем фильтрации и подачи растворимых удобрений.',
      tr: 'Damlama hatları, filtre sistemleri ve basınç ayarı ile gübre dozajlama teknikleri.',
      ar: 'دليل هندسي حول مسافات المنقطات، ووحدات الفلترة وضبط الضغط وحقن الأسمدة الذائبة.',
      es: 'Manual técnico sobre emisores, filtración y dosificación de nutrientes solubles.',
      de: 'Technischer Leitfaden zu Tropferabständen, Filtration und kontinuierlicher Nährstoffdosierung.',
      fr: 'Guide technique sur l’espacement des goutteurs, la filtration et l’injection de nutriments.',
    },
    content: {
      en: `### Engineering Precision Drip Systems

Drip irrigation delivers water and water-soluble nutrients directly to the root zone at low pressure, cutting evaporation and weed germination drastically.

#### 1. Filtration Is the Heart of the System
- **Disc and Screen Filters:** Necessary for municipal or borehole water to block inorganic sand and silt (120–130 mesh / 120–130 microns).
- **Media Sand Filters:** Essential when taking water from open irrigation canals or rivers to trap algae and organic debris.

#### 2. Fertigation Protocol
- Never mix calcium fertilizers (calcium nitrate) with phosphates or sulfates in the same concentrate tank to avoid calcium precipitate clogging.
- Flush lines with clean water for 15 minutes at the conclusion of every fertigation cycle.`,
      uz: `### Tomchilatib sug‘orish tizimini to‘g‘ri o‘rnatish

Tomchilatib sug‘orish suvni to‘g‘ridan-to‘g‘ri ildiz zonasiga yetkazib beradi va suv yo‘qotilishini 50% gacha qisqartiradi.

#### 1. Filtrlash stansiyasi
- Kanal yoki daryo suvi uchun qumli-shag‘alli filtrlar shart.
- Quduq suvi uchun diskli yoki to‘rli filtrlar (120-130 mesh) yetarli.

#### 2. Fertigatsiya qoidalari
- Kaltsiy selitrasini fosfor yoki sulfatli o‘g‘itlar bilan bir idishda aralashtirmang (cho‘kma hosil qiladi).
- O‘g‘it berish tugagach, quvurlarni toza suv bilan 15 daqiqa yuvish zarur.`,
      ru: `### Основы фертигации
Капельный полив снижает расход воды до 50% и обеспечивает точечное питание корней. Главное правило: не смешивать кальциевые удобрения с сульфатами и фосфатами в одном маточном баке во избежание засорения капельниц.`,
      tr: `### Damla Sulamada Kritik Noktalar
Filtreleme sistemlerinin düzenli temizliği ve kalsiyum ile fosfat gübrelerinin ayrı tanklarda çözülmesi damlatıcı tıkanmasını önler.`,
      ar: `### قواعد الري والتسميد بالتنقيط
الحفاظ على كفاءة الفلاتر لتجنب انسداد النقاطات، وفصل أسمدة الكالسيوم عن الفوسفات في خزانات التحضير.`,
      es: `### Protocolo de Fertirrigación
La filtración adecuada y evitar mezclar calcio con sulfatos en el mismo tanque son claves para evitar el bloqueo de goteros.`,
      de: `### Richtige Fertigation
Filtrationskontrolle und Trennung von Kalzium und Phosphatdünger in Stammlösungen verhindern Tropferverstopfungen.`,
      fr: `### Maîtrise de la Fertigation
Une bonne filtration et la séparation des engrais calciques et phosphatés évitent le colmatage des goutteurs.`,
    },
  },
  {
    id: 'ipm-biological-crop-protection',
    category: 'protection',
    date: '2026-04-05',
    readTimeMin: 8,
    author: 'AgroYordam Plant Pathology Unit',
    tags: ['IPM', 'Biocontrol', 'Neem', 'Pest Control', 'Safety'],
    title: {
      en: 'Integrated Pest Management (IPM): Biological Controls Before Chemicals',
      uz: 'Uyg‘unlashgan himoya tizimi (IPM): Kimyoviy dorilardan oldin biologik usullar',
      ru: 'Интегрированная защита растений (ИЗР): Биометоды до химических пестицидов',
      tr: 'Entegre Zararlı Yönetimi (IPM): Kimyasallardan Önce Biyolojik Mücadele',
      ar: 'الإدارة المتكاملة للآفات (IPM): المكافحة الحيوية قبل الكيميائية',
      es: 'Manejo Integrado de Plagas (MIP): Control Biológico Antes de Químicos',
      de: 'Integrierter Pflanzenschutz (IPS): Biologische Kontrolle vor Chemie',
      fr: 'Protection Intégrée des Cultures (PIC) : Le Contrôle Biologique d’Abord',
    },
    summary: {
      en: 'How to deploy beneficial parasitoid insects, entomopathogenic fungi, pheromone monitoring, and botanical extracts.',
      uz: 'Foydali yirtqich hasharotlar, feromon tutqichlar va o‘simlik ekstraktlari yordamida hosilni asrash usullari.',
      ru: 'Применение энтомофагов, трихограммы, феромонных ловушек и безопасных биопестицидов.',
      tr: 'Faydalı böcekler, feromon tuzakları ve biyolojik preparatlar ile sürdürülebilir koruma.',
      ar: 'استخدام الحشرات النافعة ومصائد الفرمونات والفطريات الحيوية للحد من استخدام المبيدات السامة.',
      es: 'Uso de insectos benéficos, trampas de feromonas y extractos botánicos para proteger los cultivos.',
      de: 'Einsatz von Nützlingen, Pheromonfallen und mikrobiellen Pflanzenschutzmitteln.',
      fr: 'Utilisation d’insectes auxiliaires, pièges à phéromones et biopesticides pour réduire les produits chimiques.',
    },
    content: {
      en: `### The Pyramid of Integrated Pest Management (IPM)

IPM is not about eradicating every single pest; it is about keeping pest populations below the Economic Injury Level (EIL) while protecting pollinators, soil biology, and human health.

#### 1. Cultural & Physical Barriers
- **Crop Rotation:** Breaks the life cycle of soil-borne pupae and host-specific fungi.
- **Trap Crops:** Planting sunflowers or mustard on border perimeters lures moths and aphids away from the cash crop.
- **Pheromone Trapping:** Monitors moth emergence to time bio-interventions precisely when caterpillars are young and susceptible.

#### 2. Biological Allies
- **Trichogramma Wasps:** Microscopic parasitoids that lay eggs inside pest moth eggs (such as cotton bollworm and corn borer), destroying them before hatching.
- **Bacillus thuringiensis (Bt):** Natural soil bacteria producing crystal proteins that target caterpillar gut linings without harming bees, humans, or birds.
- **Beauveria bassiana:** Beneficial fungus that penetrates whitefly, aphid, and thrip exoskeletons.`,
      uz: `### O‘simliklarni uyg‘unlashgan himoya qilish (IPM)

IPM — bu daladagi barcha hasharotlarni kimyoviy zaharlar bilan yo‘q qilish emas, balki foydali hasharotlar va tabiat qonunlariga tayangan holda zararkunandalarni iqtisodiy zarar chegarasidan pastda ushlab turishdir.

#### 1. Biologik himoya vositalari
- **Trixogramma va brakon:** Paxta tunlami va makkajo‘xori parvonasi tuxumlarini yo‘q qiluvchi mayda foydali arilar.
- **Gaba (oltinko‘z) va xonqizi:** Shiralar va o‘rgimchakkana tuxumlarini yeb, tabiiy muvozanatni tiklaydi.
- **Bt (Bacillus thuringiensis):** Faqat zararkunanda qurtlarga ta’sir qiluvchi xavfsiz bakterial preparat bo‘lib, asalarilarga mutlaqo zararsizdir.`,
      ru: `### Основы интегрированной защиты
ИЗР объединяет агротехнические методы, выпуск трихограммы и бракона, феромонный мониторинг и биопрепараты на основе Bt и Beauveria. Химические пестициды применяются только при превышении экономического порога вредоносности.`,
      tr: `### IPM İlkeleri
Faydalı böceklerin korunması, feromon tuzakları ve biyolojik preparatlar sayesinde hem çevre korunur hem de zararlılar kontrol altında tutulur.`,
      ar: `### مبادئ الإدارة المتكاملة للآفات
استخدام الأعداء الحيوية والمصائد الفرمونية ورش البكتيريا النافعة (Bt) قبل اللجوء للمبيدات الكيميائية.`,
      es: `### Principios del MIP
Monitoreo con feromonas y uso de organismos benéficos (Trichogramma, Bacillus thuringiensis) para mantener las plagas bajo control ecológico.`,
      de: `### IPS-Grundsätze
Schonung von Nützlingen und gezielter Einsatz mikrobieller Präparate vor dem Griff zu chemisch-synthetischen Insektiziden.`,
      fr: `### Principes de la PIC
Protection des pollinisateurs et des auxiliaires, surveillance phéromonale et biopesticides ciblés.`,
    },
  },
];
