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
