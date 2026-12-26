/* HablaLab 입문 단원 (학습 길의 첫 구간). 문장은 A1 하나만 있고 vocab.ico는 그림 단서다. */
window.HABLA_DATA.basics = [
  {
    "id": "b01",
    "icon": "👋",
    "title": "첫인사",
    "theme": "인사",
    "goalKo": "만나고 헤어질 때 하는 말",
    "patterns": [
      {"ko": "안녕하세요. (아침)", "a1": "Buenos días.", "alts": ["Hola, buenos días"], "tip": "día = 날, 하루. 점심 뒤에는 buenas tardes", "partnerEs": "¡Buenos días!", "partnerKo": "좋은 아침이에요!"},
      {"ko": "잘 지내요, 고마워요.", "a1": "Bien, gracias.", "alts": ["Muy bien, gracias"], "tip": "bien = 잘, 좋게", "partnerEs": "¿Qué tal?", "partnerKo": "잘 지내요?"},
      {"ko": "좋아요, 부탁해요.", "a1": "Sí, por favor.", "alts": ["Sí, gracias"], "tip": "por favor = 부탁할 때 붙이는 말", "partnerEs": "¿Un café?", "partnerKo": "커피 한 잔?"},
      {"ko": "안녕히 계세요, 내일 봐요!", "a1": "¡Adiós, hasta mañana!", "alts": ["Hasta mañana"], "tip": "hasta = ~까지, mañana = 내일", "partnerEs": "¡Hasta luego!", "partnerKo": "나중에 봐요!"}
    ],
    "vocab": [{"ico": "👋", "es": "hola", "ko": "안녕"}, {"ico": "🙏", "es": "gracias", "ko": "고마워요"}, {"ico": "🙇", "es": "por favor", "ko": "부탁해요"}, {"ico": "✅", "es": "sí", "ko": "네"}, {"ico": "❌", "es": "no", "ko": "아니요"}, {"ico": "🚪", "es": "adiós", "ko": "잘 가요"}],
    "freeTalk": {"openingEs": "¡Hola! ¿Qué tal?", "openingKo": "안녕! 잘 지내?"}
  },
  {
    "id": "b02",
    "icon": "🙂",
    "title": "내 이름",
    "theme": "자기소개",
    "goalKo": "이름과 나라 말하기",
    "patterns": [
      {"ko": "저는 민수예요.", "a1": "Me llamo Minsu.", "alts": ["Soy Minsu", "Mi nombre es Minsu"], "tip": "me llamo + 이름 = 내 이름은 ~예요", "partnerEs": "¿Cómo te llamas?", "partnerKo": "이름이 뭐예요?"},
      {"ko": "저는 한국 사람이에요.", "a1": "Soy de Corea.", "alts": ["Soy coreano", "Soy coreana"], "tip": "soy de + 나라 = ~에서 왔어요", "partnerEs": "¿De dónde eres?", "partnerKo": "어디에서 왔어요?"},
      {"ko": "반가워요.", "a1": "Mucho gusto.", "alts": ["Encantado", "Encantada"], "tip": "처음 만났을 때 하는 인사", "partnerEs": "Me llamo Ana.", "partnerKo": "저는 아나예요."},
      {"ko": "그리고 당신은요?", "a1": "¿Y tú?", "alts": ["¿Y usted?"], "tip": "y = 그리고, tú = 너", "partnerEs": "Soy de España.", "partnerKo": "저는 스페인 사람이에요."}
    ],
    "vocab": [{"ico": "🙋", "es": "yo", "ko": "나"}, {"ico": "🫵", "es": "tú", "ko": "너"}, {"ico": "🏷️", "es": "nombre", "ko": "이름"}, {"ico": "🇰🇷", "es": "Corea", "ko": "한국"}, {"ico": "🇪🇸", "es": "España", "ko": "스페인"}, {"ico": "🧑‍🤝‍🧑", "es": "amigo", "ko": "친구"}],
    "freeTalk": {"openingEs": "¡Hola! Soy Ana. ¿Cómo te llamas?", "openingKo": "안녕! 나는 아나야. 이름이 뭐야?"}
  },
  {
    "id": "b03",
    "icon": "🔢",
    "title": "숫자와 나이",
    "theme": "숫자",
    "goalKo": "1부터 6까지, 나이 말하기",
    "patterns": [
      {"ko": "저는 서른 살이에요.", "a1": "Tengo treinta años.", "alts": ["Treinta años"], "tip": "나이는 tener(가지다)로 말해요", "partnerEs": "¿Cuántos años tienes?", "partnerKo": "몇 살이에요?"},
      {"ko": "두 장 주세요.", "a1": "Dos, por favor.", "alts": ["Quiero dos"], "tip": "숫자 + por favor로 충분해요", "partnerEs": "¿Cuántas entradas?", "partnerKo": "표 몇 장이요?"},
      {"ko": "제 번호는 5번이에요.", "a1": "Mi número es el cinco.", "alts": ["Es el cinco", "El cinco"], "tip": "número = 숫자, 번호", "partnerEs": "¿Cuál es tu número?", "partnerKo": "몇 번이에요?"},
      {"ko": "세 명이에요.", "a1": "Somos tres.", "alts": ["Tres personas"], "tip": "somos = 우리는 ~이에요", "partnerEs": "¿Cuántos sois?", "partnerKo": "몇 명이에요?"}
    ],
    "vocab": [{"ico": "1️⃣", "es": "uno", "ko": "하나"}, {"ico": "2️⃣", "es": "dos", "ko": "둘"}, {"ico": "3️⃣", "es": "tres", "ko": "셋"}, {"ico": "4️⃣", "es": "cuatro", "ko": "넷"}, {"ico": "5️⃣", "es": "cinco", "ko": "다섯"}, {"ico": "6️⃣", "es": "seis", "ko": "여섯"}],
    "freeTalk": {"openingEs": "Hola, ¿cuántos años tienes?", "openingKo": "안녕, 몇 살이야?"}
  },
  {
    "id": "b04",
    "icon": "🍎",
    "title": "먹고 마시기",
    "theme": "음식",
    "goalKo": "원하는 것을 quiero로 말하기",
    "patterns": [
      {"ko": "물 주세요.", "a1": "Quiero agua, por favor.", "alts": ["Agua, por favor"], "tip": "quiero = 나는 ~을 원해요", "partnerEs": "¿Qué quieres?", "partnerKo": "뭐 줄까요?"},
      {"ko": "저는 배고파요.", "a1": "Tengo hambre.", "alts": ["Tengo mucha hambre"], "tip": "배고픔도 tener로: 배고픔을 가지고 있다", "partnerEs": "¿Comemos ya?", "partnerKo": "이제 먹을까요?"},
      {"ko": "사과를 먹어요.", "a1": "Como una manzana.", "alts": ["Yo como una manzana"], "tip": "como = 나는 먹어요", "partnerEs": "¿Qué comes?", "partnerKo": "뭐 먹어요?"},
      {"ko": "아주 맛있어요.", "a1": "Está muy bueno.", "alts": ["Está muy rico", "Muy bueno"], "tip": "음식 맛은 está로 말해요", "partnerEs": "¿Te gusta el pan?", "partnerKo": "빵 맛이 어때요?"}
    ],
    "vocab": [{"ico": "💧", "es": "agua", "ko": "물"}, {"ico": "🍞", "es": "pan", "ko": "빵"}, {"ico": "🍎", "es": "manzana", "ko": "사과"}, {"ico": "🥛", "es": "leche", "ko": "우유"}, {"ico": "🐟", "es": "pescado", "ko": "생선"}, {"ico": "🍚", "es": "arroz", "ko": "쌀, 밥"}],
    "freeTalk": {"openingEs": "¡Hola! ¿Tienes hambre?", "openingKo": "안녕! 배고파?"}
  },
  {
    "id": "b05",
    "icon": "👨‍👩‍👧",
    "title": "우리 가족",
    "theme": "가족",
    "goalKo": "가족을 소개하기",
    "patterns": [
      {"ko": "저는 형제가 한 명 있어요.", "a1": "Tengo un hermano.", "alts": ["Tengo una hermana"], "tip": "hermano = 남자 형제, hermana = 여자 형제", "partnerEs": "¿Tienes hermanos?", "partnerKo": "형제가 있어요?"},
      {"ko": "이분은 제 어머니예요.", "a1": "Esta es mi madre.", "alts": ["Es mi madre"], "tip": "mi = 나의", "partnerEs": "¿Quién es?", "partnerKo": "누구예요?"},
      {"ko": "제 아버지는 의사예요.", "a1": "Mi padre es médico.", "alts": ["Es médico"], "tip": "es = 그는/그녀는 ~이에요", "partnerEs": "¿Qué hace tu padre?", "partnerKo": "아버지는 무슨 일을 하세요?"},
      {"ko": "우리 가족은 작아요.", "a1": "Mi familia es pequeña.", "alts": ["Es pequeña"], "tip": "familia가 여성형이라 pequeña", "partnerEs": "¿Tienes una familia grande?", "partnerKo": "가족이 많아요?"}
    ],
    "vocab": [{"ico": "👩", "es": "madre", "ko": "어머니"}, {"ico": "👨", "es": "padre", "ko": "아버지"}, {"ico": "👦", "es": "hermano", "ko": "형제"}, {"ico": "👧", "es": "hija", "ko": "딸"}, {"ico": "👵", "es": "abuela", "ko": "할머니"}, {"ico": "👪", "es": "familia", "ko": "가족"}],
    "freeTalk": {"openingEs": "Mira, esta es mi familia. ¿Y la tuya?", "openingKo": "봐, 우리 가족이야. 너희 가족은?"}
  },
  {
    "id": "b06",
    "icon": "🏠",
    "title": "집과 물건",
    "theme": "집",
    "goalKo": "물건이 어디 있는지 묻기",
    "patterns": [
      {"ko": "제 휴대폰이 어디 있어요?", "a1": "¿Dónde está mi móvil?", "alts": ["¿Y mi móvil?"], "tip": "dónde está = 어디 있어요?", "partnerEs": "¿Qué buscas?", "partnerKo": "뭐 찾아요?"},
      {"ko": "탁자 위에 있어요.", "a1": "Está en la mesa.", "alts": ["En la mesa", "Está sobre la mesa"], "tip": "en = ~에, ~ 위에", "partnerEs": "¿Dónde están las llaves?", "partnerKo": "열쇠가 어디 있어요?"},
      {"ko": "집이 커요.", "a1": "La casa es grande.", "alts": ["Es grande", "Mi casa es grande"], "tip": "grande = 큰", "partnerEs": "¿Cómo es la casa?", "partnerKo": "집이 어때요?"},
      {"ko": "저는 열쇠가 없어요.", "a1": "No tengo la llave.", "alts": ["No tengo llave"], "tip": "동사 앞에 no만 붙이면 부정문", "partnerEs": "¿Abres la puerta?", "partnerKo": "문 열어 줄래요?"}
    ],
    "vocab": [{"ico": "🏠", "es": "casa", "ko": "집"}, {"ico": "🔑", "es": "llave", "ko": "열쇠"}, {"ico": "📱", "es": "móvil", "ko": "휴대폰"}, {"ico": "🚪", "es": "puerta", "ko": "문"}, {"ico": "🛏️", "es": "cama", "ko": "침대"}, {"ico": "🪑", "es": "silla", "ko": "의자"}],
    "freeTalk": {"openingEs": "¿Buscas algo? ¿Qué es?", "openingKo": "뭐 찾아? 뭔데?"}
  },
  {
    "id": "b07",
    "icon": "💛",
    "title": "좋아하는 것",
    "theme": "취향",
    "goalKo": "me gusta로 좋고 싫음 말하기",
    "patterns": [
      {"ko": "저는 음악을 좋아해요.", "a1": "Me gusta la música.", "alts": ["Me gusta mucho la música"], "tip": "me gusta = 나는 ~이 좋아요", "partnerEs": "¿Qué te gusta?", "partnerKo": "뭐 좋아해요?"},
      {"ko": "저도요.", "a1": "A mí también.", "alts": ["Yo también"], "tip": "también = 또한, 역시", "partnerEs": "Me gusta bailar.", "partnerKo": "저는 춤추는 걸 좋아해요."},
      {"ko": "저는 축구를 안 좋아해요.", "a1": "No me gusta el fútbol.", "alts": ["No me gusta mucho el fútbol"], "tip": "no를 me gusta 앞에 붙여요", "partnerEs": "¿Vemos el partido?", "partnerKo": "경기 볼까요?"},
      {"ko": "저는 고양이가 정말 좋아요.", "a1": "Me encantan los gatos.", "alts": ["Me gustan mucho los gatos"], "tip": "여러 마리(복수)라서 encantan", "partnerEs": "¿Te gustan los gatos?", "partnerKo": "고양이 좋아해요?"}
    ],
    "vocab": [{"ico": "🎵", "es": "música", "ko": "음악"}, {"ico": "⚽", "es": "fútbol", "ko": "축구"}, {"ico": "🐱", "es": "gato", "ko": "고양이"}, {"ico": "🐶", "es": "perro", "ko": "개"}, {"ico": "📚", "es": "libro", "ko": "책"}, {"ico": "🎬", "es": "película", "ko": "영화"}],
    "freeTalk": {"openingEs": "Me gusta mucho la música. ¿Y a ti?", "openingKo": "난 음악을 정말 좋아해. 너는?"}
  },
  {
    "id": "b08",
    "icon": "⏰",
    "title": "시간과 요일",
    "theme": "시간",
    "goalKo": "언제인지 묻고 답하기",
    "patterns": [
      {"ko": "지금 몇 시예요?", "a1": "¿Qué hora es?", "alts": ["¿Tienes hora?"], "tip": "hora = 시간", "partnerEs": "¡Ay, es tarde!", "partnerKo": "아, 늦었네!"},
      {"ko": "세 시예요.", "a1": "Son las tres.", "alts": ["Las tres"], "tip": "1시만 es la una, 나머지는 son las", "partnerEs": "¿Qué hora tienes?", "partnerKo": "몇 시예요?"},
      {"ko": "오늘은 월요일이에요.", "a1": "Hoy es lunes.", "alts": ["Es lunes", "Lunes"], "tip": "요일은 소문자로 써요", "partnerEs": "¿Qué día es hoy?", "partnerKo": "오늘 무슨 요일이에요?"},
      {"ko": "내일은 일 안 해요.", "a1": "Mañana no trabajo.", "alts": ["No trabajo mañana"], "tip": "trabajo = 나는 일해요", "partnerEs": "¿Trabajas mañana?", "partnerKo": "내일 일해요?"}
    ],
    "vocab": [{"ico": "☀️", "es": "hoy", "ko": "오늘"}, {"ico": "🌅", "es": "mañana", "ko": "내일, 아침"}, {"ico": "🌙", "es": "noche", "ko": "밤"}, {"ico": "🕒", "es": "hora", "ko": "시간"}, {"ico": "📅", "es": "lunes", "ko": "월요일"}, {"ico": "🎉", "es": "sábado", "ko": "토요일"}],
    "freeTalk": {"openingEs": "Hola, ¿qué haces hoy?", "openingKo": "안녕, 오늘 뭐 해?"}
  },
  {
    "id": "b09",
    "icon": "🚶",
    "title": "어디 가요?",
    "theme": "이동",
    "goalKo": "voy a로 가는 곳 말하기",
    "patterns": [
      {"ko": "저는 집에 가요.", "a1": "Voy a casa.", "alts": ["Me voy a casa"], "tip": "voy a = 나는 ~에 가요", "partnerEs": "¿Adónde vas?", "partnerKo": "어디 가요?"},
      {"ko": "버스로 가요.", "a1": "Voy en autobús.", "alts": ["En autobús"], "tip": "en + 탈것 = ~을 타고", "partnerEs": "¿Cómo vas al trabajo?", "partnerKo": "직장에 어떻게 가요?"},
      {"ko": "학교는 가까워요.", "a1": "La escuela está cerca.", "alts": ["Está cerca"], "tip": "cerca = 가까이, lejos = 멀리", "partnerEs": "¿Está lejos la escuela?", "partnerKo": "학교가 멀어요?"},
      {"ko": "우리 같이 가요.", "a1": "Vamos juntos.", "alts": ["Vamos"], "tip": "vamos = 우리 가요, 가자", "partnerEs": "¿Vas al parque?", "partnerKo": "공원에 가요?"}
    ],
    "vocab": [{"ico": "🚌", "es": "autobús", "ko": "버스"}, {"ico": "🚗", "es": "coche", "ko": "자동차"}, {"ico": "🏫", "es": "escuela", "ko": "학교"}, {"ico": "🌳", "es": "parque", "ko": "공원"}, {"ico": "🏪", "es": "tienda", "ko": "가게"}, {"ico": "🏙️", "es": "ciudad", "ko": "도시"}],
    "freeTalk": {"openingEs": "¡Hola! ¿Adónde vas?", "openingKo": "안녕! 어디 가?"}
  },
  {
    "id": "b10",
    "icon": "🏃",
    "title": "매일 하는 일",
    "theme": "하루",
    "goalKo": "자주 쓰는 동사로 하루 말하기",
    "patterns": [
      {"ko": "저는 아침에 커피를 마셔요.", "a1": "Bebo café por la mañana.", "alts": ["Por la mañana bebo café"], "tip": "por la mañana = 아침에", "partnerEs": "¿Qué bebes por la mañana?", "partnerKo": "아침에 뭐 마셔요?"},
      {"ko": "저는 스페인어를 공부해요.", "a1": "Estudio español.", "alts": ["Yo estudio español"], "tip": "estudiar → 나는 estudio", "partnerEs": "¿Qué estudias?", "partnerKo": "뭐 공부해요?"},
      {"ko": "저는 서울에 살아요.", "a1": "Vivo en Seúl.", "alts": ["Yo vivo en Seúl"], "tip": "vivir → 나는 vivo", "partnerEs": "¿Dónde vives?", "partnerKo": "어디 살아요?"},
      {"ko": "저는 밤에 책을 읽어요.", "a1": "Leo por la noche.", "alts": ["Por la noche leo"], "tip": "leer → 나는 leo", "partnerEs": "¿Qué haces por la noche?", "partnerKo": "밤에 뭐 해요?"}
    ],
    "vocab": [{"ico": "🍽️", "es": "comer", "ko": "먹다"}, {"ico": "🥤", "es": "beber", "ko": "마시다"}, {"ico": "📖", "es": "leer", "ko": "읽다"}, {"ico": "✏️", "es": "estudiar", "ko": "공부하다"}, {"ico": "💼", "es": "trabajar", "ko": "일하다"}, {"ico": "😴", "es": "dormir", "ko": "자다"}],
    "freeTalk": {"openingEs": "¿Qué haces por la mañana?", "openingKo": "아침에 뭐 해?"}
  },
  {
    "id": "b11",
    "icon": "😀",
    "title": "기분과 몸 상태",
    "theme": "상태",
    "goalKo": "estoy로 지금 상태 말하기",
    "patterns": [
      {"ko": "저는 피곤해요.", "a1": "Estoy cansado.", "alts": ["Estoy cansada"], "tip": "여성은 cansada", "partnerEs": "¿Cómo estás?", "partnerKo": "어때요?"},
      {"ko": "저는 행복해요.", "a1": "Estoy feliz.", "alts": ["Estoy muy feliz"], "tip": "estoy = 지금 나는 ~한 상태예요", "partnerEs": "¡Qué cara tan alegre!", "partnerKo": "표정이 정말 밝네요!"},
      {"ko": "저는 추워요.", "a1": "Tengo frío.", "alts": ["Tengo mucho frío"], "tip": "추위도 tener로 말해요", "partnerEs": "¿Cierro la ventana?", "partnerKo": "창문 닫을까요?"},
      {"ko": "저는 몸이 안 좋아요.", "a1": "Estoy mal.", "alts": ["No estoy bien"], "tip": "bien ↔ mal", "partnerEs": "¿Estás bien?", "partnerKo": "괜찮아요?"}
    ],
    "vocab": [{"ico": "😀", "es": "feliz", "ko": "행복한"}, {"ico": "😢", "es": "triste", "ko": "슬픈"}, {"ico": "😴", "es": "cansado", "ko": "피곤한"}, {"ico": "🥶", "es": "frío", "ko": "추위"}, {"ico": "🥵", "es": "calor", "ko": "더위"}, {"ico": "🤒", "es": "enfermo", "ko": "아픈"}],
    "freeTalk": {"openingEs": "Hola, ¿cómo estás hoy?", "openingKo": "안녕, 오늘 어때?"}
  },
  {
    "id": "b12",
    "icon": "❓",
    "title": "모를 때 묻기",
    "theme": "질문",
    "goalKo": "막혔을 때 쓰는 생존 문장",
    "patterns": [
      {"ko": "이게 뭐예요?", "a1": "¿Qué es esto?", "alts": ["¿Esto qué es?"], "tip": "esto = 이것", "partnerEs": "Mira esto.", "partnerKo": "이것 좀 봐요."},
      {"ko": "이해를 못 했어요.", "a1": "No entiendo.", "alts": ["No lo entiendo"], "tip": "entender → 나는 entiendo", "partnerEs": "¿Entiendes?", "partnerKo": "이해했어요?"},
      {"ko": "스페인어를 조금 해요.", "a1": "Hablo un poco de español.", "alts": ["Un poco"], "tip": "un poco = 조금", "partnerEs": "¿Hablas español?", "partnerKo": "스페인어 하세요?"},
      {"ko": "천천히 말해 주세요.", "a1": "Habla despacio, por favor.", "alts": ["Despacio, por favor", "Más despacio"], "tip": "despacio = 천천히", "partnerEs": "¿Vas a venir mañana a la fiesta?", "partnerKo": "내일 파티에 올 거예요?"}
    ],
    "vocab": [{"ico": "❓", "es": "qué", "ko": "무엇"}, {"ico": "👤", "es": "quién", "ko": "누구"}, {"ico": "📍", "es": "dónde", "ko": "어디"}, {"ico": "⏳", "es": "cuándo", "ko": "언제"}, {"ico": "🐢", "es": "despacio", "ko": "천천히"}, {"ico": "🤏", "es": "poco", "ko": "조금"}],
    "freeTalk": {"openingEs": "¡Hola! ¿Hablas español?", "openingKo": "안녕! 스페인어 할 줄 알아?"}
  }
];

/* 단원별 읽기 지문. 키는 단원 id(기본 여행 코스는 day 숫자). options의 첫 항목이 정답이고 화면에서 섞는다.
   packs.js 묶음은 "read" 항목으로 직접 넣어도 된다. 지문이 없는 단원은 단원 문장으로 읽기 문제를 만든다. */
window.HABLA_DATA.reads = {
  "b01": {"es": "—¡Hola, Ana! Buenos días.\n—Buenos días, Luis. ¿Qué tal?\n—Bien, gracias. ¿Un café?\n—No, gracias. ¡Hasta mañana!", "ko": "—안녕, 아나! 좋은 아침이야.\n—좋은 아침, 루이스. 잘 지내?\n—응, 고마워. 커피 마실래?\n—아니, 괜찮아. 내일 봐!", "qs": [{"q": "지금은 언제인가요?", "options": ["아침", "밤", "저녁"]}, {"q": "아나는 커피를 마시나요?", "options": ["아니요", "네", "내일 마셔요"]}]},
  "b02": {"es": "Hola, me llamo Jisu. Soy de Corea. Mi amigo es Pablo. Pablo es de España.", "ko": "안녕하세요, 저는 지수예요. 한국에서 왔어요. 제 친구는 파블로예요. 파블로는 스페인 사람이에요.", "qs": [{"q": "지수는 어디에서 왔나요?", "options": ["한국", "스페인", "멕시코"]}, {"q": "파블로는 누구인가요?", "options": ["지수의 친구", "지수의 아버지", "선생님"]}]},
  "b03": {"es": "Tengo treinta años. Mi hermana tiene cinco años. En casa somos cuatro.", "ko": "저는 서른 살이에요. 제 여동생은 다섯 살이에요. 집에는 네 명이 살아요.", "qs": [{"q": "여동생은 몇 살인가요?", "options": ["다섯 살", "네 살", "서른 살"]}, {"q": "집에 몇 명이 있나요?", "options": ["네 명", "다섯 명", "세 명"]}]},
  "b04": {"es": "Tengo hambre. Como pan y una manzana. Mi amiga come pescado con arroz. ¡Está muy bueno!", "ko": "나는 배고파요. 빵과 사과를 먹어요. 내 친구는 생선과 밥을 먹어요. 아주 맛있어요!", "qs": [{"q": "나는 무엇을 먹나요?", "options": ["빵과 사과", "생선과 밥", "빵과 우유"]}, {"q": "친구의 음식은 어떤가요?", "options": ["맛있어요", "차가워요", "맛없어요"]}]},
  "b05": {"es": "Esta es mi familia. Mi madre se llama Rosa y es médica. Mi padre es profesor. Tengo un hermano pequeño.", "ko": "우리 가족이에요. 어머니 이름은 로사이고 의사예요. 아버지는 선생님이에요. 남동생이 한 명 있어요.", "qs": [{"q": "로사는 무슨 일을 하나요?", "options": ["의사", "선생님", "요리사"]}, {"q": "형제는 누가 있나요?", "options": ["남동생", "누나", "없어요"]}]},
  "b06": {"es": "Mi casa es pequeña. Hay una cama, una mesa y dos sillas. Mi móvil está en la cama. ¿Y la llave? ¡No está!", "ko": "우리 집은 작아요. 침대 하나, 탁자 하나, 의자 두 개가 있어요. 휴대폰은 침대 위에 있어요. 그런데 열쇠는? 없어요!", "qs": [{"q": "휴대폰은 어디 있나요?", "options": ["침대 위", "탁자 위", "의자 위"]}, {"q": "없는 것은 무엇인가요?", "options": ["열쇠", "휴대폰", "의자"]}]},
  "b07": {"es": "A Marta le gusta la música y le gustan los perros. A mí me gustan los gatos. No nos gusta el fútbol.", "ko": "마르타는 음악과 개를 좋아해요. 나는 고양이를 좋아해요. 우리는 축구를 좋아하지 않아요.", "qs": [{"q": "마르타는 어떤 동물을 좋아하나요?", "options": ["개", "고양이", "새"]}, {"q": "두 사람이 안 좋아하는 것은?", "options": ["축구", "음악", "고양이"]}]},
  "b08": {"es": "Hoy es sábado. No trabajo. Son las tres. A las seis veo una película con mi hermana.", "ko": "오늘은 토요일이에요. 일을 안 해요. 지금은 세 시예요. 여섯 시에 언니와 영화를 봐요.", "qs": [{"q": "지금 몇 시인가요?", "options": ["세 시", "여섯 시", "한 시"]}, {"q": "여섯 시에 무엇을 하나요?", "options": ["영화를 봐요", "일을 해요", "잠을 자요"]}]},
  "b09": {"es": "Voy a la escuela en autobús. La escuela está lejos. Mi amigo va en coche. El sábado vamos juntos al parque.", "ko": "나는 버스로 학교에 가요. 학교는 멀어요. 내 친구는 자동차로 가요. 토요일에는 같이 공원에 가요.", "qs": [{"q": "나는 학교에 어떻게 가나요?", "options": ["버스로", "자동차로", "걸어서"]}, {"q": "토요일에 어디에 가나요?", "options": ["공원", "학교", "가게"]}]},
  "b10": {"es": "Vivo en Seúl y trabajo en una tienda. Por la mañana bebo café. Por la noche estudio español y leo un poco.", "ko": "나는 서울에 살고 가게에서 일해요. 아침에는 커피를 마셔요. 밤에는 스페인어를 공부하고 책을 조금 읽어요.", "qs": [{"q": "어디에서 일하나요?", "options": ["가게", "학교", "병원"]}, {"q": "스페인어는 언제 공부하나요?", "options": ["밤", "아침", "점심"]}]},
  "b11": {"es": "Hoy estoy cansado, pero estoy feliz. Mi hermana está enferma y tiene frío. Está en la cama.", "ko": "오늘 나는 피곤하지만 행복해요. 내 여동생은 아프고 추워해요. 침대에 있어요.", "qs": [{"q": "누가 아픈가요?", "options": ["여동생", "나", "어머니"]}, {"q": "나는 지금 어떤가요?", "options": ["피곤하지만 행복해요", "슬프고 추워요", "아파요"]}]},
  "b12": {"es": "—Perdona, ¿qué es esto?\n—Es un libro de español.\n—No entiendo. ¿Hablas más despacio?\n—Claro. Es... un... libro.", "ko": "—저기요, 이게 뭐예요?\n—스페인어 책이에요.\n—이해를 못 했어요. 더 천천히 말해 줄래요?\n—그럼요. 이건... 책... 이에요.", "qs": [{"q": "이것은 무엇인가요?", "options": ["스페인어 책", "휴대폰", "커피"]}, {"q": "무엇을 부탁했나요?", "options": ["천천히 말하기", "크게 말하기", "책 사기"]}]},
  "1": {"es": "Lucía entra en un café. Pide un café con leche y un zumo para su hija. No quiere azúcar. Paga con tarjeta.", "ko": "루시아가 카페에 들어가요. 카페라테와 딸이 마실 주스를 주문해요. 설탕은 원하지 않아요. 카드로 계산해요.", "qs": [{"q": "주스는 누구 것인가요?", "options": ["딸", "루시아", "친구"]}, {"q": "어떻게 계산하나요?", "options": ["카드", "현금", "휴대폰"]}]},
  "2": {"es": "Hoy Marcos trabaja en un café. Compra un croissant y pide la clave del wifi. A las doce compra un café para llevar y se va.", "ko": "오늘 마르코스는 카페에서 일해요. 크루아상을 사고 와이파이 비밀번호를 물어봐요. 12시에 커피를 포장해서 나가요.", "qs": [{"q": "마르코스가 물어본 것은?", "options": ["와이파이 비밀번호", "화장실", "가격"]}, {"q": "언제 나가나요?", "options": ["12시", "2시", "10시"]}]},
  "3": {"es": "Somos dos y no tenemos reserva. El camarero tiene una mesa al lado de la ventana. Nos recomienda el pescado y pedimos agua.", "ko": "우리는 두 명이고 예약을 안 했어요. 종업원에게 창가 자리가 하나 있어요. 생선을 추천해 줘서 물과 함께 주문해요.", "qs": [{"q": "자리는 어디인가요?", "options": ["창가", "문 앞", "테라스"]}, {"q": "종업원이 추천한 것은?", "options": ["생선", "고기", "수프"]}]},
  "4": {"es": "La comida está muy rica, pero Eva tiene alergia a los cacahuetes. El camarero le cambia el postre. Al final pagan por separado.", "ko": "음식은 아주 맛있지만 에바는 땅콩 알레르기가 있어요. 종업원이 디저트를 바꿔 줘요. 마지막에는 따로 계산해요.", "qs": [{"q": "왜 디저트를 바꿨나요?", "options": ["땅콩 알레르기 때문에", "맛이 없어서", "너무 비싸서"]}, {"q": "계산은 어떻게 했나요?", "options": ["따로", "에바가 전부", "종업원이"]}]},
  "5": {"es": "Busco el metro. Una señora me ayuda: «Todo recto y la segunda a la derecha». No está lejos, son cinco minutos a pie.", "ko": "나는 지하철을 찾고 있어요. 한 아주머니가 도와줘요. “쭉 가서 두 번째 골목에서 오른쪽이에요.” 멀지 않아요, 걸어서 5분이에요.", "qs": [{"q": "어느 쪽으로 돌아야 하나요?", "options": ["오른쪽", "왼쪽", "돌지 않아요"]}, {"q": "얼마나 걸리나요?", "options": ["걸어서 5분", "버스로 5분", "걸어서 15분"]}]},
  "6": {"es": "Para ir al museo, tomo la línea dos. Tengo que cambiar en la estación de Sol. El billete cuesta dos euros.", "ko": "박물관에 가려면 2호선을 타요. 솔 역에서 갈아타야 해요. 표는 2유로예요.", "qs": [{"q": "어디에서 갈아타나요?", "options": ["솔 역", "박물관", "2호선 종점"]}, {"q": "표는 얼마인가요?", "options": ["2유로", "3유로", "무료"]}]},
  "7": {"es": "Quiero una camisa azul. Me pruebo la talla M, pero es pequeña. La L me queda bien y cuesta veinte euros.", "ko": "나는 파란 셔츠를 원해요. M 사이즈를 입어 보니 작아요. L 사이즈가 잘 맞고 20유로예요.", "qs": [{"q": "잘 맞는 사이즈는?", "options": ["L", "M", "S"]}, {"q": "셔츠는 무슨 색인가요?", "options": ["파란색", "빨간색", "흰색"]}]},
  "8": {"es": "En el mercado, Pedro prueba una naranja. Está muy dulce y compra medio kilo. Paga en efectivo y pide un recibo.", "ko": "시장에서 페드로가 오렌지를 맛봐요. 아주 달아서 반 킬로를 사요. 현금으로 내고 영수증을 부탁해요.", "qs": [{"q": "오렌지 맛은 어떤가요?", "options": ["달아요", "셔요", "써요"]}, {"q": "얼마나 사나요?", "options": ["반 킬로", "1킬로", "한 개"]}]},
  "9": {"es": "Tenemos una reserva para tres noches. La habitación está en la cuarta planta y hay ascensor. El desayuno es de siete a diez.", "ko": "우리는 3박을 예약했어요. 방은 4층에 있고 엘리베이터가 있어요. 아침 식사는 7시부터 10시까지예요.", "qs": [{"q": "며칠 묵나요?", "options": ["3박", "4박", "7박"]}, {"q": "아침 식사는 몇 시에 끝나나요?", "options": ["10시", "7시", "9시"]}]},
  "10": {"es": "Mi vuelo sale por la noche. Dejo la maleta en la recepción y paseo por la ciudad. A las cinco vuelvo al hotel por mi maleta.", "ko": "비행기는 밤에 출발해요. 가방을 프런트에 맡기고 시내를 산책해요. 다섯 시에 가방을 찾으러 호텔로 돌아와요.", "qs": [{"q": "가방은 어디에 맡겼나요?", "options": ["프런트", "공항", "택시"]}, {"q": "왜 호텔로 돌아오나요?", "options": ["가방을 찾으러", "잠을 자러", "밥을 먹으러"]}]},
  "11": {"es": "Tomo un taxi al aeropuerto. Hay mucho tráfico y tardamos cuarenta minutos. Hace calor, así que el taxista pone el aire.", "ko": "공항까지 택시를 타요. 차가 많이 막혀서 40분 걸려요. 더워서 기사님이 에어컨을 켜요.", "qs": [{"q": "왜 오래 걸렸나요?", "options": ["차가 막혀서", "길을 잃어서", "비가 와서"]}, {"q": "기사님이 한 일은?", "options": ["에어컨을 켰어요", "창문을 닫았어요", "음악을 틀었어요"]}]},
  "12": {"es": "Desde anoche me duele la cabeza. En la farmacia me dan unas pastillas. Tengo que tomar una cada ocho horas, después de comer.", "ko": "어젯밤부터 머리가 아파요. 약국에서 알약을 줘요. 8시간마다 한 알씩, 식사 후에 먹어야 해요.", "qs": [{"q": "약은 언제 먹나요?", "options": ["식사 후", "식사 전", "자기 전에만"]}, {"q": "어디가 아픈가요?", "options": ["머리", "배", "다리"]}]},
  "13": {"es": "Sofía es de Corea y vive en Madrid. Estudia español por la tarde. Todavía le cuesta hablar, pero tiene muchos amigos.", "ko": "소피아는 한국에서 왔고 마드리드에 살아요. 오후에 스페인어를 공부해요. 아직 말하기는 어렵지만 친구가 많아요.", "qs": [{"q": "소피아가 어려워하는 것은?", "options": ["말하기", "읽기", "친구 사귀기"]}, {"q": "언제 공부하나요?", "options": ["오후", "아침", "밤"]}]},
  "14": {"es": "A Leo le gusta hacer ejercicio. El domingo va al parque con Carla. Quedan a las diez y después comen juntos.", "ko": "레오는 운동을 좋아해요. 일요일에 카를라와 공원에 가요. 열 시에 만나고 그다음에 같이 밥을 먹어요.", "qs": [{"q": "언제 만나나요?", "options": ["일요일 열 시", "토요일 열 시", "일요일 두 시"]}, {"q": "운동 후에 무엇을 하나요?", "options": ["같이 밥을 먹어요", "집에 가요", "영화를 봐요"]}]},
  "p001": {"es": "Hace dos años que no veo a Marta. Hoy la encuentro en la calle. ¡Está igual! Tiene mucho trabajo, pero quedamos para el viernes.", "ko": "마르타를 못 본 지 2년 됐어요. 오늘 길에서 만났어요. 하나도 안 변했어요! 일이 많지만 금요일에 만나기로 했어요.", "qs": [{"q": "두 사람은 얼마 만에 만났나요?", "options": ["2년", "2주", "1년"]}, {"q": "언제 다시 만나나요?", "options": ["금요일", "내일", "주말"]}]},
  "p002": {"es": "Mensaje de Dani: «Perdona, llego tarde. El autobús no viene. Estoy ahí en quince minutos. ¿Me pides un café?»", "ko": "다니의 메시지: “미안, 늦어. 버스가 안 와. 15분이면 도착해. 커피 좀 시켜 줄래?”", "qs": [{"q": "다니는 왜 늦나요?", "options": ["버스가 안 와서", "늦잠을 자서", "길을 잃어서"]}, {"q": "다니가 부탁한 것은?", "options": ["커피 주문", "약속 취소", "마중 나오기"]}]},
  "p003": {"es": "Este sábado Ana quiere descansar en casa. Su amigo Raúl va a un concierto y la invita. Al final Ana dice: «¡Me apunto!»", "ko": "이번 토요일에 아나는 집에서 쉬고 싶어요. 친구 라울이 콘서트에 가면서 초대해요. 결국 아나는 “나도 갈래!”라고 해요.", "qs": [{"q": "아나는 결국 어떻게 하나요?", "options": ["콘서트에 가요", "집에서 쉬어요", "일을 해요"]}, {"q": "누가 초대했나요?", "options": ["라울", "아나", "아나의 언니"]}]},
  "p004": {"es": "Es mi primera semana en la empresa. Trabajo en el equipo de marketing con cuatro personas. Laura lleva cinco años aquí y me ayuda mucho.", "ko": "회사에서 보내는 첫 주예요. 네 사람과 함께 마케팅 팀에서 일해요. 라우라는 여기서 5년째이고 나를 많이 도와줘요.", "qs": [{"q": "나는 언제부터 일했나요?", "options": ["이번 주", "5년 전", "작년"]}, {"q": "라우라는 어떤 사람인가요?", "options": ["나를 도와주는 동료", "나의 사장님", "새 직원"]}]},
  "p005": {"es": "La reunión empieza a las diez. Hay que preparar el informe para el jueves. Carlos necesita más tiempo y todos están de acuerdo.", "ko": "회의는 열 시에 시작해요. 목요일까지 보고서를 준비해야 해요. 카를로스는 시간이 더 필요하고 모두 동의해요.", "qs": [{"q": "보고서는 언제까지인가요?", "options": ["목요일", "오늘", "월요일"]}, {"q": "모두 무엇에 동의했나요?", "options": ["시간이 더 필요하다는 것", "회의를 취소하는 것", "보고서를 안 쓰는 것"]}]},
  "p006": {"es": "El ordenador de Eva no funciona. Le pide ayuda a Juan. Juan lo apaga, espera un minuto y lo enciende. ¡Ya funciona!", "ko": "에바의 컴퓨터가 안 돼요. 후안에게 도움을 청해요. 후안은 컴퓨터를 끄고 1분 기다렸다가 다시 켜요. 이제 돼요!", "qs": [{"q": "후안은 어떻게 고쳤나요?", "options": ["껐다 켰어요", "새로 샀어요", "전화했어요"]}, {"q": "누구의 컴퓨터인가요?", "options": ["에바", "후안", "회사 사장님"]}]},
  "p007": {"es": "Voy al gimnasio los lunes, miércoles y viernes. Hoy hay mucha gente. Un chico usa mi máquina favorita, así que nos turnamos.", "ko": "나는 월, 수, 금에 헬스장에 가요. 오늘은 사람이 많아요. 어떤 남자가 내가 좋아하는 기구를 쓰고 있어서 번갈아 써요.", "qs": [{"q": "일주일에 몇 번 가나요?", "options": ["세 번", "두 번", "매일"]}, {"q": "기구는 어떻게 쓰나요?", "options": ["번갈아 써요", "혼자 써요", "못 써요"]}]},
  "p008": {"es": "Hoy corro cinco kilómetros. Me duelen las piernas y estoy muy cansado. Bebo agua y descanso. Aun así, me siento bien.", "ko": "오늘 5킬로미터를 뛰어요. 다리가 아프고 아주 피곤해요. 물을 마시고 쉬어요. 그래도 기분은 좋아요.", "qs": [{"q": "어디가 아픈가요?", "options": ["다리", "팔", "머리"]}, {"q": "기분은 어떤가요?", "options": ["좋아요", "나빠요", "슬퍼요"]}]},
  "p009": {"es": "Llego a Sevilla, pero mi maleta está en París. Es negra y grande. Mañana la envían a mi hotel. Hoy compro una camiseta.", "ko": "세비야에 도착했는데 가방은 파리에 있어요. 검고 커요. 내일 호텔로 보내 준대요. 오늘은 티셔츠를 사요.", "qs": [{"q": "가방은 지금 어디 있나요?", "options": ["파리", "세비야", "호텔"]}, {"q": "오늘 무엇을 하나요?", "options": ["티셔츠를 사요", "가방을 받아요", "집으로 돌아가요"]}]},
  "p010": {"es": "He perdido el móvil en el metro. Una chica me deja su teléfono y llamo a mi número. ¡Contesta un señor! Mi móvil está en la estación.", "ko": "지하철에서 휴대폰을 잃어버렸어요. 한 여자가 전화를 빌려줘서 내 번호로 걸어요. 어떤 아저씨가 받아요! 내 휴대폰은 역에 있어요.", "qs": [{"q": "휴대폰은 어디 있나요?", "options": ["역", "집", "경찰서"]}, {"q": "어떻게 찾았나요?", "options": ["내 번호로 전화해서", "경찰에 신고해서", "새로 사서"]}]},
  "p011": {"es": "El tren de las nueve está cancelado. El próximo sale a las once. Cambio el billete gratis y espero en la cafetería.", "ko": "아홉 시 기차가 취소됐어요. 다음 기차는 열한 시에 출발해요. 표를 무료로 바꾸고 카페에서 기다려요.", "qs": [{"q": "새 기차는 몇 시인가요?", "options": ["열한 시", "아홉 시", "열 시"]}, {"q": "표를 바꾸는 데 얼마 들었나요?", "options": ["무료", "11유로", "9유로"]}]},
  "p012": {"es": "Marta me invita a cenar en su casa. Le llevo flores. La casa es muy bonita y tiene un salón grande. Le ayudo con los platos.", "ko": "마르타가 저녁 식사에 초대해요. 꽃을 가져가요. 집은 아주 예쁘고 거실이 커요. 나는 설거지를 도와줘요.", "qs": [{"q": "무엇을 선물했나요?", "options": ["꽃", "와인", "책"]}, {"q": "나는 무엇을 도왔나요?", "options": ["설거지", "요리", "청소"]}]},
  "p013": {"es": "Por la noche veo una serie con mi pareja. A mí me gustan las comedias, pero hoy vemos una de miedo. ¡No duermo bien!", "ko": "밤에 애인과 드라마를 봐요. 나는 코미디를 좋아하지만 오늘은 무서운 걸 봐요. 잠을 잘 못 자요!", "qs": [{"q": "오늘 본 것은?", "options": ["무서운 드라마", "코미디", "뉴스"]}, {"q": "그래서 어떻게 됐나요?", "options": ["잠을 잘 못 자요", "많이 웃어요", "배가 고파요"]}]},
  "p014": {"es": "Escucho una canción en español cada día. Al principio no entiendo la letra, pero la escucho muchas veces. ¡Ahora la canto!", "ko": "매일 스페인어 노래를 한 곡 들어요. 처음에는 가사를 못 알아듣지만 여러 번 들어요. 이제는 따라 불러요!", "qs": [{"q": "처음에 어려웠던 것은?", "options": ["가사", "제목", "춤"]}, {"q": "지금은 무엇을 하나요?", "options": ["노래를 불러요", "가사를 써요", "춤을 춰요"]}]},
  "p015": {"es": "Por la mañana hace sol, pero por la tarde llueve mucho. No tengo paraguas y entro en una librería. Compro un libro.", "ko": "아침에는 해가 나지만 오후에는 비가 많이 와요. 우산이 없어서 서점에 들어가요. 책을 한 권 사요.", "qs": [{"q": "왜 서점에 들어갔나요?", "options": ["비가 와서", "책을 사려고", "친구를 만나려고"]}, {"q": "오후 날씨는 어떤가요?", "options": ["비가 와요", "해가 나요", "눈이 와요"]}]},
  "p016": {"es": "Clara tiene un examen mañana y está preocupada. Su hermano le dice: «No te preocupes, estudias mucho». Al final aprueba y está muy contenta.", "ko": "클라라는 내일 시험이 있어서 걱정해요. 오빠가 “걱정 마, 너 공부 많이 하잖아”라고 말해요. 결국 합격해서 아주 기뻐요.", "qs": [{"q": "클라라는 왜 걱정했나요?", "options": ["시험 때문에", "오빠 때문에", "일 때문에"]}, {"q": "결과는 어땠나요?", "options": ["합격했어요", "떨어졌어요", "시험을 안 봤어요"]}]},
  "p017": {"es": "¿Vivir en la ciudad o en el campo? Para Luis es mejor el campo: es tranquilo. Para mí depende: la ciudad tiene más trabajo.", "ko": "도시에서 살까요, 시골에서 살까요? 루이스에게는 조용한 시골이 더 좋아요. 나에게는 상황에 따라 달라요. 도시에는 일자리가 더 많거든요.", "qs": [{"q": "루이스가 시골을 좋아하는 이유는?", "options": ["조용해서", "일이 많아서", "싸서"]}, {"q": "도시의 좋은 점은?", "options": ["일자리가 많아요", "조용해요", "집이 커요"]}]},
  "p018": {"es": "Mi amigo habla muy rápido. Dice: «Es pan comido». No entiendo y pregunto: «¿Qué significa?». Significa que es muy fácil.", "ko": "내 친구는 말이 아주 빨라요. “Es pan comido”라고 말해요. 이해를 못 해서 “무슨 뜻이야?”라고 물어요. 아주 쉽다는 뜻이에요.", "qs": [{"q": "“Es pan comido”의 뜻은?", "options": ["아주 쉽다", "빵을 먹었다", "배가 고프다"]}, {"q": "친구는 어떻게 말하나요?", "options": ["빠르게", "천천히", "작게"]}]},
  "p019": {"es": "Hoy voy a la peluquería. Enseño una foto en el móvil. El peluquero corta poco porque no lo quiero muy corto. ¡Ha quedado genial!", "ko": "오늘 미용실에 가요. 휴대폰으로 사진을 보여 줘요. 너무 짧은 건 싫어서 미용사가 조금만 잘라요. 정말 멋지게 됐어요!", "qs": [{"q": "무엇을 보여 줬나요?", "options": ["사진", "그림", "잡지"]}, {"q": "머리를 얼마나 잘랐나요?", "options": ["조금만", "아주 짧게", "안 잘랐어요"]}]},
  "p020": {"es": "En mi piso no hay agua caliente. Llamo al dueño y manda a un técnico. La reparación cuesta ochenta euros, pero paga el dueño.", "ko": "우리 집에 뜨거운 물이 안 나와요. 집주인에게 전화하니 기사님을 보내 줘요. 수리비는 80유로지만 집주인이 내요.", "qs": [{"q": "수리비는 누가 내나요?", "options": ["집주인", "나", "기사님"]}, {"q": "무슨 문제인가요?", "options": ["뜨거운 물이 안 나와요", "불이 안 켜져요", "문이 안 열려요"]}]},
  "p021": {"es": "Quiero enviar un paquete a mi familia en Corea. Por avión tarda una semana y por barco, dos meses. Lo envío por avión.", "ko": "한국에 있는 가족에게 소포를 보내고 싶어요. 비행기로는 일주일, 배로는 두 달 걸려요. 비행기로 보내요.", "qs": [{"q": "소포는 얼마나 걸리나요?", "options": ["일주일", "두 달", "하루"]}, {"q": "누구에게 보내나요?", "options": ["가족", "친구", "회사"]}]},
  "p022": {"es": "Hoy cocino una tortilla: huevos, patatas y un poco de sal. Mi amigo la prueba y dice que falta sal. ¡Pero come tres trozos!", "ko": "오늘 토르티야를 만들어요. 달걀, 감자, 소금 조금. 친구가 맛보고 소금이 부족하대요. 그런데 세 조각이나 먹어요!", "qs": [{"q": "부족한 것은?", "options": ["소금", "달걀", "감자"]}, {"q": "친구는 얼마나 먹었나요?", "options": ["세 조각", "한 조각", "안 먹었어요"]}]},
  "p023": {"es": "En la fiesta hablo con Nico. Lleva un año en Madrid y le gusta viajar, como a mí. Me da su número y quedamos el domingo.", "ko": "파티에서 니코와 이야기해요. 마드리드에 온 지 1년 됐고 나처럼 여행을 좋아해요. 번호를 알려 줘서 일요일에 만나기로 해요.", "qs": [{"q": "두 사람의 공통점은?", "options": ["여행을 좋아해요", "같은 회사에 다녀요", "한국 사람이에요"]}, {"q": "언제 만나나요?", "options": ["일요일", "토요일", "내일"]}]},
  "p024": {"es": "Ayer quedé con un amigo de la escuela. De niños jugábamos al fútbol juntos. Ahora él vive en Barcelona y yo fui a verlo.", "ko": "어제 학교 친구를 만났어요. 어릴 때 우리는 같이 축구를 했어요. 지금 친구는 바르셀로나에 살아서 내가 보러 갔어요.", "qs": [{"q": "두 사람은 어릴 때 무엇을 했나요?", "options": ["축구", "수영", "음악"]}, {"q": "친구는 지금 어디 사나요?", "options": ["바르셀로나", "마드리드", "서울"]}]},
  "p025": {"es": "El año que viene quiero viajar a España. Por eso practico español diez minutos cada día. Todavía no hablo muy bien, pero entiendo más.", "ko": "내년에 스페인으로 여행 가고 싶어요. 그래서 매일 10분씩 스페인어를 연습해요. 아직 말은 잘 못하지만 더 많이 알아들어요.", "qs": [{"q": "왜 스페인어를 연습하나요?", "options": ["스페인에 가고 싶어서", "시험이 있어서", "일 때문에"]}, {"q": "하루에 얼마나 연습하나요?", "options": ["10분", "1시간", "30분"]}]}
};

/* 루틴 완주 다음 날 보너스 상자에서 하나씩 나오는 관용 표현 */
window.HABLA_DATA.idioms = [
  {"es": "Es pan comido.", "ko": "식은 죽 먹기야.", "tip": "직역: 먹은 빵이다"},
  {"es": "¡Qué guay!", "ko": "완전 멋지다!", "tip": "스페인에서 정말 자주 쓰는 감탄사"},
  {"es": "Estoy en las nubes.", "ko": "딴생각하고 있었어.", "tip": "직역: 구름 속에 있다"},
  {"es": "No pasa nada.", "ko": "괜찮아, 별일 아니야.", "tip": "사과를 받을 때 쓰는 말"},
  {"es": "¡Ojalá!", "ko": "제발 그랬으면!", "tip": "바람을 한 단어로 말할 때"},
  {"es": "Poco a poco.", "ko": "조금씩, 천천히.", "tip": "공부할 때 스스로에게 하기 좋은 말"},
  {"es": "¡Venga!", "ko": "자, 어서! / 힘내!", "tip": "재촉, 응원, 작별 인사에 두루 써요"},
  {"es": "Me da igual.", "ko": "난 아무거나 상관없어.", "tip": "직역: 나에게는 똑같다"},
  {"es": "¡Vaya tela!", "ko": "참, 기가 막히네!", "tip": "놀라거나 어이없을 때"},
  {"es": "Costar un ojo de la cara.", "ko": "엄청 비싸다.", "tip": "직역: 얼굴의 눈 하나 값이다"},
  {"es": "Tirar la toalla.", "ko": "포기하다.", "tip": "직역: 수건을 던지다"},
  {"es": "¿Qué más da?", "ko": "무슨 상관이야?", "tip": "별로 중요하지 않다고 할 때"},
  {"es": "Dormir como un tronco.", "ko": "아주 푹 자다.", "tip": "직역: 통나무처럼 자다"},
  {"es": "¡No me digas!", "ko": "설마, 진짜?", "tip": "직역: 나에게 말하지 마"},
  {"es": "Ponerse las pilas.", "ko": "정신 차리고 힘내다.", "tip": "직역: 건전지를 끼우다"},
  {"es": "Más vale tarde que nunca.", "ko": "늦더라도 안 하는 것보다 낫다.", "tip": "스페인 속담"},
  {"es": "Echar de menos.", "ko": "그리워하다.", "tip": "Te echo de menos = 보고 싶어"},
  {"es": "Ser uña y carne.", "ko": "아주 친한 사이다.", "tip": "직역: 손톱과 살이다"},
  {"es": "¡Que aproveche!", "ko": "맛있게 드세요!", "tip": "식사하는 사람에게 건네는 인사"},
  {"es": "Estar como una cabra.", "ko": "좀 엉뚱하다.", "tip": "직역: 염소 같다"}
];
