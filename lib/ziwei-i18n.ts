import { Locale } from "./i18n";

/**
 * 紫微斗数页面文案（10 语言）。
 *
 * 术语处理约定（与站内其他命理页一致）：
 * - 十二宫名：中文/日文用原字（日文用新字体），韩文用韩文，其余用英文标准译名
 * - 星名：中文/日文保留原字；其余语言在星名下方给英文译名（十四主星 + 常用辅星）
 */

export interface ZiweiMessages {
  eyebrow: string;
  title: string;
  subtitle: string;
  free: string;
  formTitle: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  birthPlacePh: string;
  birthPlaceTip: string;
  gender: string;
  male: string;
  female: string;
  submit: string;
  submitting: string;
  loginHint: string;
  chartTitle: string;
  lifePalace: string;
  bodyPalace: string;
  soulStar: string;
  bodyStar: string;
  wuxingJu: string;
  lunarDate: string;
  trueSolar: string;
  daxian: string;
  maleShort: string;
  femaleShort: string;
  nameLabel: string;
  yearGZ: string;
  hourZhi: string;
  readingTitle: string;
  readingWait: string;
  readingEmpty: string;
  errRequired: string;
  errDate: string;
  errTime: string;
  errNetwork: string;
  retry: string;
  disclaimer: string;
  palaces: string[]; // 顺序：命宫 兄弟 夫妻 子女 财帛 疾厄 迁移 交友 官禄 田宅 福德 父母
}

const ZH_PLACES = ["命宫", "兄弟宫", "夫妻宫", "子女宫", "财帛宫", "疾厄宫", "迁移宫", "交友宫", "官禄宫", "田宅宫", "福德宫", "父母宫"];
const JA_PLACES = ["命宮", "兄弟宮", "夫妻宮", "子女宮", "財帛宮", "疾厄宮", "遷移宮", "交友宮", "官祿宮", "田宅宮", "福德宮", "父母宮"];
const KO_PLACES = ["명궁", "형제궁", "부처궁", "자녀궁", "재백궁", "질액궁", "천이궁", "교우궁", "관록궁", "전택궁", "복덕궁", "부모궁"];
const EN_PLACES = [
  "Life",
  "Siblings",
  "Spouse",
  "Children",
  "Wealth",
  "Health",
  "Travel",
  "Friends",
  "Career",
  "Property",
  "Spirit & Fortune",
  "Parents",
];

const ZIWEI: Record<Locale, ZiweiMessages> = {
  en: {
    eyebrow: "Zi Wei Dou Shu",
    title: "Purple Star Chart",
    subtitle:
      "The twelve palaces of Zi Wei Dou Shu, cast from your exact birth data — a deterministic chart, then a written reading of what sits in each palace.",
    free: "Free",
    formTitle: "Your birth data",
    birthDate: "Date of birth (solar calendar)",
    birthTime: "Time of birth",
    birthPlace: "Place of birth",
    birthPlacePh: "e.g. Beijing, Shanghai, New York",
    birthPlaceTip:
      "Province + city is enough. Used to convert clock time to true solar time — the hour pillar decides your Life Palace, one hour off changes the whole chart.",
    gender: "Gender",
    male: "Male",
    female: "Female",
    submit: "Cast my chart",
    submitting: "Casting…",
    loginHint: "Sign in to cast your chart and save your reading for free.",
    chartTitle: "The chart",
    lifePalace: "Life Palace",
    bodyPalace: "Body Palace",
    soulStar: "Soul Ruler",
    bodyStar: "Body Ruler",
    wuxingJu: "Five-Element Phase",
    lunarDate: "Lunar date",
    trueSolar: "True solar time",
    daxian: "10-Year Luck Cycle",
    maleShort: "M",
    femaleShort: "F",
    nameLabel: "Palace",
    yearGZ: "Year pillar",
    hourZhi: "Hour branch",
    readingTitle: "Reading",
    readingWait: "The chart is ready. Writing the reading — usually under a minute.",
    readingEmpty: "No reading yet.",
    errRequired: "Please fill in date, time and place of birth.",
    errDate: "Date must look like 1990-05-20.",
    errTime: "Time must look like 10:30.",
    errNetwork: "Network hiccup. Please try again.",
    retry: "Try again",
    disclaimer:
      "Zi Wei Dou Shu is a traditional Chinese system of symbolic interpretation. Presented for cultural and entertainment purposes — not a prediction of fact, and not a substitute for medical, legal or financial advice.",
    palaces: EN_PLACES,
  },
  zh: {
    eyebrow: "紫微斗数",
    title: "紫微斗数命盘",
    subtitle:
      "按出生时刻排出十二宫命盘：十四主星、六吉六煞、四化与大限。盘由引擎计算，解读由模型据盘撰写。",
    free: "免费",
    formTitle: "出生信息",
    birthDate: "出生日期（阳历）",
    birthTime: "出生时间",
    birthPlace: "出生地",
    birthPlacePh: "如：北京、上海、纽约",
    birthPlaceTip:
      "省市即可。用于把钟表时间换算成真太阳时——时辰定命宫，差一个时辰整盘皆变。",
    gender: "性别",
    male: "男",
    female: "女",
    submit: "排盘",
    submitting: "排盘中…",
    loginHint: "排盘需要登录——解读由模型生成，需要账号来控制成本，才不会向所有人收费。",
    chartTitle: "命盘",
    lifePalace: "命宫",
    bodyPalace: "身宫",
    soulStar: "命主",
    bodyStar: "身主",
    wuxingJu: "五行局",
    lunarDate: "农历",
    trueSolar: "真太阳时",
    daxian: "大限",
    maleShort: "男",
    femaleShort: "女",
    nameLabel: "宫位",
    yearGZ: "年干支",
    hourZhi: "时支",
    readingTitle: "命盘解读",
    readingWait: "盘已排好，正在写解读——通常一分钟内。",
    readingEmpty: "暂无解读。",
    errRequired: "请填写完整的出生日期、时间和出生地。",
    errDate: "日期格式应为 1990-05-20。",
    errTime: "时间格式应为 10:30。",
    errNetwork: "网络不稳，请再试一次。",
    retry: "重试",
    disclaimer:
      "紫微斗数为中国传统象数体系，仅供文化研究与娱乐参考，不构成对未来的预测，也不替代医疗、法律或财务建议。",
    palaces: ZH_PLACES,
  },
  ja: {
    eyebrow: "紫微斗数",
    title: "紫微斗数命盤",
    subtitle:
      "出生時刻から十二宮の命盤を起こします。十四主星・六吉六煞・四化・大限まで。盤は計算エンジン、読み解きはモデルが担当します。",
    free: "無料",
    formTitle: "出生データ",
    birthDate: "生年月日（新暦）",
    birthTime: "出生時刻",
    birthPlace: "出生地",
    birthPlacePh: "例：北京、上海、東京",
    birthPlaceTip:
      "省・市だけで十分です。時計の時刻を真太陽時に補正するために使います。時刻が命宮を決めるため、一辰違えば盤が変わります。",
    gender: "性別",
    male: "男性",
    female: "女性",
    submit: "命盤を出す",
    submitting: "作成中…",
    loginHint: "命盤の作成にはログインが必要です。読み解きはモデル生成のため、無料を維持するのにアカウントを使います。",
    chartTitle: "命盤",
    lifePalace: "命宮",
    bodyPalace: "身宮",
    soulStar: "命主",
    bodyStar: "身主",
    wuxingJu: "五行局",
    lunarDate: "旧暦",
    trueSolar: "真太陽時",
    daxian: "大限",
    maleShort: "男",
    femaleShort: "女",
    nameLabel: "宮位",
    yearGZ: "年干支",
    hourZhi: "時支",
    readingTitle: "読み解き",
    readingWait: "盤ができました。読み解きを書いています（通常1分以内）。",
    readingEmpty: "読み解きはまだありません。",
    errRequired: "生年月日・時刻・出生地をすべて入力してください。",
    errDate: "日付は 1990-05-20 の形式で入力してください。",
    errTime: "時刻は 10:30 の形式で入力してください。",
    errNetwork: "通信が不安定です。もう一度お試しください。",
    retry: "再試行",
    disclaimer:
      "紫微斗数は中国の伝統的な象徴体系です。文化・娯楽目的の参考情報であり、未来の予測ではなく、医療・法律・金融の助言に代わるものではありません。",
    palaces: JA_PLACES,
  },
  ko: {
    eyebrow: "자미두수",
    title: "자미두수 명반",
    subtitle:
      "출생 시각으로 십이궁 명반을 세웁니다. 십사주성·육길육살·사화·대한까지. 명반은 엔진이 계산하고 해석은 모델이 씁니다.",
    free: "무료",
    formTitle: "출생 정보",
    birthDate: "생년월일(양력)",
    birthTime: "출생 시각",
    birthPlace: "출생지",
    birthPlacePh: "예: 베이징, 상하이, 서울",
    birthPlaceTip:
      "성·시만으로 충분합니다. 시계 시각을 진태양시로 보정하는 데 씁니다. 시각이 명궁을 정하므로 한 시간만 달라도 명반이 달라집니다.",
    gender: "성별",
    male: "남성",
    female: "여성",
    submit: "명반 보기",
    submitting: "작성 중…",
    loginHint: "명반을 세우려면 로그인이 필요합니다. 해석은 모델이 생성하므로 무료로 유지하려면 계정이 필요합니다.",
    chartTitle: "명반",
    lifePalace: "명궁",
    bodyPalace: "신궁",
    soulStar: "명주",
    bodyStar: "신주",
    wuxingJu: "오행국",
    lunarDate: "음력",
    trueSolar: "진태양시",
    daxian: "대한",
    maleShort: "남",
    femaleShort: "여",
    nameLabel: "궁위",
    yearGZ: "연간지",
    hourZhi: "시지",
    readingTitle: "해석",
    readingWait: "명반이 준비되었습니다. 해석을 작성 중입니다(보통 1분 이내).",
    readingEmpty: "아직 해석이 없습니다.",
    errRequired: "생년월일·시각·출생지를 모두 입력해 주세요.",
    errDate: "날짜는 1990-05-20 형식으로 입력해 주세요.",
    errTime: "시각은 10:30 형식으로 입력해 주세요.",
    errNetwork: "네트워크가 불안정합니다. 다시 시도해 주세요.",
    retry: "다시 시도",
    disclaimer:
      "자미두수는 중국의 전통 상징 체계입니다. 문화·오락 목적의 참고 자료이며 미래를 예측하지 않고, 의료·법률·금융 조언을 대신하지 않습니다.",
    palaces: KO_PLACES,
  },
  es: {
    eyebrow: "Zi Wei Dou Shu",
    title: "Carta de la Estrella Púrpura",
    subtitle:
      "Los doce palacios del Zi Wei Dou Shu calculados con tus datos exactos de nacimiento: la carta la calcula un motor y la lectura la escribe el modelo.",
    free: "Gratis",
    formTitle: "Tus datos de nacimiento",
    birthDate: "Fecha de nacimiento (calendario solar)",
    birthTime: "Hora de nacimiento",
    birthPlace: "Lugar de nacimiento",
    birthPlacePh: "p. ej. Pekín, Shanghái, Madrid",
    birthPlaceTip:
      "Con provincia y ciudad basta. Se usa para convertir la hora del reloj en hora solar verdadera: la hora fija el Palacio de la Vida y una hora de diferencia cambia toda la carta.",
    gender: "Género",
    male: "Hombre",
    female: "Mujer",
    submit: "Calcular mi carta",
    submitting: "Calculando…",
    loginHint: "Inicia sesión para calcular la carta: la lectura la genera el modelo y la cuenta nos permite mantenerla gratuita.",
    chartTitle: "La carta",
    lifePalace: "Palacio de la Vida",
    bodyPalace: "Palacio del Cuerpo",
    soulStar: "Estrella vital",
    bodyStar: "Estrella corporal",
    wuxingJu: "Casa de los cinco elementos",
    lunarDate: "Fecha lunar",
    trueSolar: "Hora solar verdadera",
    daxian: "Década",
    maleShort: "H",
    femaleShort: "M",
    nameLabel: "Palacio",
    yearGZ: "Pilar del año",
    hourZhi: "Rama horaria",
    readingTitle: "Lectura",
    readingWait: "La carta está lista. Escribiendo la lectura, normalmente menos de un minuto.",
    readingEmpty: "Aún no hay lectura.",
    errRequired: "Completa fecha, hora y lugar de nacimiento.",
    errDate: "La fecha debe tener el formato 1990-05-20.",
    errTime: "La hora debe tener el formato 10:30.",
    errNetwork: "Fallo de red. Inténtalo de nuevo.",
    retry: "Reintentar",
    disclaimer:
      "El Zi Wei Dou Shu es un sistema tradicional chino de interpretación simbólica. Se ofrece con fines culturales y de entretenimiento: no predice hechos ni sustituye consejos médicos, legales o financieros.",
    palaces: EN_PLACES,
  },
  fr: {
    eyebrow: "Zi Wei Dou Shu",
    title: "Carte de l'Étoile Pourpre",
    subtitle:
      "Les douze palais du Zi Wei Dou Shu calculés à partir de vos données de naissance exactes : la carte par un moteur, la lecture par le modèle.",
    free: "Gratuit",
    formTitle: "Vos données de naissance",
    birthDate: "Date de naissance (calendrier solaire)",
    birthTime: "Heure de naissance",
    birthPlace: "Lieu de naissance",
    birthPlacePh: "ex. Pékin, Shanghai, Paris",
    birthPlaceTip:
      "Province et ville suffisent. Sert à convertir l'heure de l'horloge en heure solaire vraie : l'heure fixe le Palais de la Vie, une heure d'écart change toute la carte.",
    gender: "Genre",
    male: "Homme",
    female: "Femme",
    submit: "Calculer ma carte",
    submitting: "Calcul en cours…",
    loginHint: "Connectez-vous pour calculer la carte : la lecture est générée par le modèle, le compte nous permet de la garder gratuite.",
    chartTitle: "La carte",
    lifePalace: "Palais de la Vie",
    bodyPalace: "Palais du Corps",
    soulStar: "Étoile vitale",
    bodyStar: "Étoile du corps",
    wuxingJu: "Bureau des cinq éléments",
    lunarDate: "Date lunaire",
    trueSolar: "Heure solaire vraie",
    daxian: "Décennie",
    maleShort: "H",
    femaleShort: "F",
    nameLabel: "Palais",
    yearGZ: "Pilier de l'année",
    hourZhi: "Branche horaire",
    readingTitle: "Lecture",
    readingWait: "La carte est prête. Rédaction de la lecture, généralement moins d'une minute.",
    readingEmpty: "Pas encore de lecture.",
    errRequired: "Renseignez la date, l'heure et le lieu de naissance.",
    errDate: "La date doit être au format 1990-05-20.",
    errTime: "L'heure doit être au format 10:30.",
    errNetwork: "Problème réseau. Réessayez.",
    retry: "Réessayer",
    disclaimer:
      "Le Zi Wei Dou Shu est un système chinois traditionnel d'interprétation symbolique. Présenté à des fins culturelles et de divertissement : il ne prédit pas les faits et ne remplace pas un avis médical, juridique ou financier.",
    palaces: EN_PLACES,
  },
  de: {
    eyebrow: "Zi Wei Dou Shu",
    title: "Karte des Purpursterns",
    subtitle:
      "Die zwölf Paläste des Zi Wei Dou Shu aus deinen genauen Geburtsdaten: die Karte rechnet eine Engine, die Deutung schreibt das Modell.",
    free: "Kostenlos",
    formTitle: "Deine Geburtsdaten",
    birthDate: "Geburtsdatum (Sonnenkalender)",
    birthTime: "Geburtszeit",
    birthPlace: "Geburtsort",
    birthPlacePh: "z. B. Peking, Shanghai, Berlin",
    birthPlaceTip:
      "Provinz und Stadt genügen. Wird genutzt, um die Uhrzeit in wahre Sonnenzeit umzurechnen: die Stunde bestimmt den Lebenspalast, eine Stunde Unterschied verändert die ganze Karte.",
    gender: "Geschlecht",
    male: "Männlich",
    female: "Weiblich",
    submit: "Karte berechnen",
    submitting: "Wird berechnet…",
    loginHint: "Zum Berechnen bitte anmelden: die Deutung erzeugt das Modell, das Konto hält das Angebot kostenlos.",
    chartTitle: "Die Karte",
    lifePalace: "Lebenspalast",
    bodyPalace: "Körperspalast",
    soulStar: "Lebensstern",
    bodyStar: "Körperstern",
    wuxingJu: "Fünf-Elemente-Amt",
    lunarDate: "Monddatum",
    trueSolar: "Wahre Sonnenzeit",
    daxian: "Dekade",
    maleShort: "M",
    femaleShort: "W",
    nameLabel: "Palast",
    yearGZ: "Jahressäule",
    hourZhi: "Stundenzweig",
    readingTitle: "Deutung",
    readingWait: "Die Karte steht. Deutung wird geschrieben, meist unter einer Minute.",
    readingEmpty: "Noch keine Deutung.",
    errRequired: "Bitte Datum, Uhrzeit und Geburtsort ausfüllen.",
    errDate: "Datum bitte im Format 1990-05-20.",
    errTime: "Uhrzeit bitte im Format 10:30.",
    errNetwork: "Netzwerkfehler. Bitte erneut versuchen.",
    retry: "Erneut versuchen",
    disclaimer:
      "Zi Wei Dou Shu ist ein traditionelles chinesisches Symbolsystem. Bereitgestellt zu Kultur- und Unterhaltungszwecken: keine Tatsachenvorhersage und kein Ersatz für medizinische, rechtliche oder finanzielle Beratung.",
    palaces: EN_PLACES,
  },
  pt: {
    eyebrow: "Zi Wei Dou Shu",
    title: "Carta da Estrela Púrpura",
    subtitle:
      "Os doze palácios do Zi Wei Dou Shu calculados com os teus dados exatos de nascimento: a carta é calculada por um motor e a leitura é escrita pelo modelo.",
    free: "Grátis",
    formTitle: "Os teus dados de nascimento",
    birthDate: "Data de nascimento (calendário solar)",
    birthTime: "Hora de nascimento",
    birthPlace: "Local de nascimento",
    birthPlacePh: "ex. Pequim, Xangai, Lisboa",
    birthPlaceTip:
      "Província e cidade bastam. Serve para converter a hora do relógio em hora solar verdadeira: a hora define o Palácio da Vida e uma hora de diferença muda toda a carta.",
    gender: "Género",
    male: "Homem",
    female: "Mulher",
    submit: "Calcular a minha carta",
    submitting: "A calcular…",
    loginHint: "Inicia sessão para calcular a carta: a leitura é gerada pelo modelo e a conta permite manter isto gratuito.",
    chartTitle: "A carta",
    lifePalace: "Palácio da Vida",
    bodyPalace: "Palácio do Corpo",
    soulStar: "Estrela vital",
    bodyStar: "Estrela do corpo",
    wuxingJu: "Casa dos cinco elementos",
    lunarDate: "Data lunar",
    trueSolar: "Hora solar verdadeira",
    daxian: "Década",
    maleShort: "H",
    femaleShort: "M",
    nameLabel: "Palácio",
    yearGZ: "Pilar do ano",
    hourZhi: "Ramo horário",
    readingTitle: "Leitura",
    readingWait: "A carta está pronta. A escrever a leitura, normalmente menos de um minuto.",
    readingEmpty: "Ainda sem leitura.",
    errRequired: "Preenche data, hora e local de nascimento.",
    errDate: "A data deve ter o formato 1990-05-20.",
    errTime: "A hora deve ter o formato 10:30.",
    errNetwork: "Falha de rede. Tenta novamente.",
    retry: "Tentar novamente",
    disclaimer:
      "O Zi Wei Dou Shu é um sistema tradicional chinês de interpretação simbólica. Apresentado para fins culturais e de entretenimento: não prevê factos nem substitui aconselhamento médico, jurídico ou financeiro.",
    palaces: EN_PLACES,
  },
  ru: {
    eyebrow: "Цзы Вэй Доу Шу",
    title: "Карта Пурпурной звезды",
    subtitle:
      "Двенадцать дворцов Цзы Вэй Доу Шу по точным данным рождения: карту считает движок, трактовку пишет модель.",
    free: "Бесплатно",
    formTitle: "Данные рождения",
    birthDate: "Дата рождения (солнечный календарь)",
    birthTime: "Время рождения",
    birthPlace: "Место рождения",
    birthPlacePh: "напр. Пекин, Шанхай, Москва",
    birthPlaceTip:
      "Достаточно области и города. Нужно, чтобы перевести время на часах в истинное солнечное: час задаёт Дворец жизни, разница в час меняет всю карту.",
    gender: "Пол",
    male: "Мужской",
    female: "Женский",
    submit: "Построить карту",
    submitting: "Строим…",
    loginHint: "Для построения нужен вход: трактовку генерирует модель, аккаунт позволяет оставлять это бесплатным.",
    chartTitle: "Карта",
    lifePalace: "Дворец жизни",
    bodyPalace: "Дворец тела",
    soulStar: "Звезда жизни",
    bodyStar: "Звезда тела",
    wuxingJu: "Бюро пяти элементов",
    lunarDate: "Лунная дата",
    trueSolar: "Истинное солнечное время",
    daxian: "Десятилетие",
    maleShort: "М",
    femaleShort: "Ж",
    nameLabel: "Дворец",
    yearGZ: "Столп года",
    hourZhi: "Часовая ветвь",
    readingTitle: "Трактовка",
    readingWait: "Карта готова. Пишем трактовку — обычно меньше минуты.",
    readingEmpty: "Трактовки пока нет.",
    errRequired: "Укажите дату, время и место рождения.",
    errDate: "Дата в формате 1990-05-20.",
    errTime: "Время в формате 10:30.",
    errNetwork: "Сбой сети. Попробуйте ещё раз.",
    retry: "Повторить",
    disclaimer:
      "Цзы Вэй Доу Шу — традиционная китайская символическая система. Материал носит культурно-развлекательный характер, не предсказывает факты и не заменяет медицинские, юридические или финансовые консультации.",
    palaces: EN_PLACES,
  },
  ar: {
    eyebrow: "تسي وي دوشو",
    title: "خريطة النجم الأرجواني",
    subtitle:
      "الأبراج الاثنا عشر في تسي وي دوشو محسوبة من بيانات ميلادك بدقة: الخريطة يحسبها محرك، والقراءة يكتبها النموذج.",
    free: "مجاني",
    formTitle: "بيانات ميلادك",
    birthDate: "تاريخ الميلاد (التقويم الشمسي)",
    birthTime: "وقت الميلاد",
    birthPlace: "مكان الميلاد",
    birthPlacePh: "مثل: بكين، شنغهاي، القاهرة",
    birthPlaceTip:
      "المحافظة والمدينة تكفيان. يُستخدم لتحويل وقت الساعة إلى الوقت الشمسي الحقيقي، فالساعة تحدد برج الحياة، وفرق ساعة يغيّر الخريطة كلها.",
    gender: "الجنس",
    male: "ذكر",
    female: "أنثى",
    submit: "احسب خريطتي",
    submitting: "جارٍ الحساب…",
    loginHint: "سجّل الدخول لحساب الخريطة: القراءة يولّدها النموذج، والحساب يبقي الخدمة مجانية.",
    chartTitle: "الخريطة",
    lifePalace: "برج الحياة",
    bodyPalace: "برج الجسد",
    soulStar: "نجم الحياة",
    bodyStar: "نجم الجسد",
    wuxingJu: "طور العناصر الخمسة",
    lunarDate: "التاريخ القمري",
    trueSolar: "الوقت الشمسي الحقيقي",
    daxian: "العقد",
    maleShort: "ذ",
    femaleShort: "أ",
    nameLabel: "البرج",
    yearGZ: "عمود السنة",
    hourZhi: "فرع الساعة",
    readingTitle: "القراءة",
    readingWait: "الخريطة جاهزة. نكتب القراءة، عادة أقل من دقيقة.",
    readingEmpty: "لا توجد قراءة بعد.",
    errRequired: "يرجى إدخال تاريخ الميلاد ووقته ومكانه.",
    errDate: "التاريخ بصيغة 1990-05-20.",
    errTime: "الوقت بصيغة 10:30.",
    errNetwork: "انقطاع في الشبكة. أعد المحاولة.",
    retry: "إعادة المحاولة",
    disclaimer:
      "تسي وي دوشو نظام رمزي صيني تقليدي. يُقدَّم لأغراض ثقافية وترفيهية، ولا يتنبأ بالوقائع ولا يغني عن المشورة الطبية أو القانونية أو المالية.",
    palaces: EN_PLACES,
  },
};

export function getZiweiMessages(locale: Locale): ZiweiMessages {
  return ZIWEI[locale] || ZIWEI.en;
}

/** 中文宫名 → 各语言的宫位索引（用于把引擎返回的 name 映射成序号） */
const PALACE_INDEX: Record<string, number> = {
  命宫: 0, 兄弟宫: 1, 夫妻宫: 2, 子女宫: 3, 财帛宫: 4, 疾厄宫: 5,
  迁移宫: 6, 交友宫: 7, 仆役宫: 7, 官禄宫: 8, 田宅宫: 9, 福德宫: 10, 父母宫: 11,
};

export function palaceLabel(locale: Locale, name: string): string {
  const t = getZiweiMessages(locale);
  const idx = PALACE_INDEX[name];
  if (idx === undefined) return name;
  return t.palaces[idx];
}

/**
 * 十四主星 + 常用辅星的英文（其他语言同用）。未知星名原样返回中文，
 * 宁可露出原字也不硬编一个错译。
 */
const STAR_EN: Record<string, string> = {
  紫微: "Zi Wei",
  天机: "Tian Ji",
  太阳: "Tai Yang",
  武曲: "Wu Qu",
  天同: "Tian Tong",
  廉贞: "Lian Zhen",
  天府: "Tian Fu",
  太阴: "Tai Yin",
  贪狼: "Tan Lang",
  巨门: "Ju Men",
  天相: "Tian Xiang",
  天梁: "Tian Liang",
  七杀: "Qi Sha",
  破军: "Po Jun",
  左辅: "Zuo Fu",
  右弼: "You Bi",
  文昌: "Wen Chang",
  文曲: "Wen Qu",
  天魁: "Tian Kui",
  天钺: "Tian Yue",
  禄存: "Lu Cun",
  天马: "Tian Ma",
  擎羊: "Qing Yang",
  陀罗: "Tuo Luo",
  火星: "Huo Xing",
  铃星: "Ling Xing",
  地空: "Di Kong",
  地劫: "Di Jie",
  红鸾: "Hong Luan",
  天喜: "Tian Xi",
  华盖: "Hua Gai",
  咸池: "Xian Chi",
  孤辰: "Gu Chen",
  寡宿: "Gua Su",
  天姚: "Tian Yao",
  天刑: "Tian Xing",
};

export function starGloss(locale: Locale, name: string): string {
  if (locale === "zh" || locale === "ja" || locale === "ko") return "";
  return STAR_EN[name] || "";
}
