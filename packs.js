/* HablaLab 확장 표현 묶음 (직접 작성). 새 묶음은 배열 맨 뒤에 추가하고 added에 날짜를 적는다 → 학습 길의 ‘생활 확장’ 구간에 최신 묶음부터 나온다.
   앱의 기본 언어는 영어다. 새 묶음에는 아래 두 가지가 꼭 있어야 하고, 이 파일 안에 적는다 (i18n.js·stories.js는 고치지 않아도 된다).

   1) "en": 묶음에 쓴 모든 한국어(title, theme, goalKo, ko, partnerKo, tip, vocab의 ko, openingKo)의 영어.
      "en": {"친구와 안부": "Catching up with a friend", "요즘 어떻게 지내?": "How's everything?", …}
      이미 i18n.js에 있는 한국어는 빼도 된다. 한 묶음 안에서 서로 다른 표현·단어의 영어가 같으면 안 된다.
   2) "story": 묶음의 상황을 다룬 긴 읽기 지문. 해석과 문제는 영어. 안 배운 낱말이 조금 섞여도 된다.
      "story": {
        "title": "Two years later",
        "text": [["Clara espera en la cola del supermercado.", "Clara is waiting in the supermarket queue."], …],   ← 10~13문장, 80단어 이상, 반전이나 재미가 있는 이야기
        "qs": [{"q": "Where do Clara and Bruno meet?", "options": ["At the supermarket", "At a bakery", "At university"]}, …],   ← 4개, 첫 보기가 정답. 요지·사실·이유·낱말 뜻을 섞는다
        "gap": ["cesta", "casa", "mano"],   ← [지문에 딱 한 번 나오는 낱말, 오답, 오답]. 오답을 넣으면 뜻이나 문법이 어색해야 한다
        "more": [["¿Cómo está tu familia?", "How is your family?"], …]   ← 같은 상황의 새 문장 6개 (10단어까지). 듣기·쓰기·단어 레슨에 쓰므로 patterns와 겹치면 안 된다
      }
   예시는 stories.js에 많다. 추가한 뒤: node tools/check-packs.cjs && node tools/smoke.cjs */
window.HABLA_DATA.packs = [
  {
    "id": "p001",
    "added": "2026-12-25",
    "icon": "👋",
    "title": "친구와 안부",
    "theme": "친구",
    "goalKo": "오랜만에 만난 친구와 근황 나누기",
    "patterns": [
      {"ko": "요즘 어떻게 지내?", "a1": "¿Qué tal todo?", "a2": "¿Qué tal te va últimamente?", "b1": "¿Cómo te han ido las cosas últimamente?", "alts": ["¿Cómo estás?", "¿Cómo te va?"], "tip": "últimamente = 요즘, 최근에", "partnerEs": "¡Hola! ¡Qué alegría verte!", "partnerKo": "안녕! 만나서 정말 반갑다!"},
      {"ko": "요즘 일이 많아.", "a1": "Tengo mucho trabajo.", "a2": "Últimamente tengo mucho trabajo.", "b1": "La verdad es que últimamente estoy hasta arriba de trabajo.", "alts": ["Estoy muy ocupado", "Estoy muy ocupada"], "tip": "estar hasta arriba = 일이 산더미다 (구어)", "partnerEs": "¿Y tú? ¿Qué tal el trabajo?", "partnerKo": "너는? 일은 어때?"},
      {"ko": "너 하나도 안 변했다.", "a1": "¡Estás igual!", "a2": "¡No has cambiado nada!", "b1": "¡Parece que no pasan los años por ti!", "alts": ["Estás igual que siempre"], "tip": "no ... nada = 전혀 ~않다", "partnerEs": "¿Cuánto hace que no nos vemos? ¿Dos años?", "partnerKo": "우리 못 본 지 얼마나 됐지? 2년?"},
      {"ko": "조만간 한번 보자.", "a1": "Nos vemos pronto.", "a2": "A ver si quedamos pronto.", "b1": "A ver si quedamos un día de estos y nos ponemos al día.", "alts": ["Quedamos pronto", "A ver si nos vemos pronto"], "tip": "quedar = 약속 잡고 만나다", "partnerEs": "Bueno, me tengo que ir ya.", "partnerKo": "음, 나 이제 가야 해."}
    ],
    "vocab": [{"es": "últimamente", "ko": "요즘"}, {"es": "ocupado", "ko": "바쁜"}, {"es": "quedar", "ko": "약속해서 만나다"}, {"es": "pronto", "ko": "곧"}],
    "freeTalk": {"openingEs": "¡Hola! ¡Cuánto tiempo! ¿Cómo te va?", "openingKo": "안녕! 오랜만이야! 어떻게 지내?"}
  },
  {
    "id": "p002",
    "added": "2026-12-25",
    "icon": "📱",
    "title": "약속 바꾸기",
    "theme": "약속",
    "goalKo": "늦거나 못 갈 때 미안하다고 하고 다시 잡기",
    "patterns": [
      {"ko": "나 조금 늦을 것 같아.", "a1": "Llego un poco tarde.", "a2": "Creo que voy a llegar un poco tarde.", "b1": "Perdona, me temo que voy a llegar un poco tarde.", "alts": ["Voy a llegar tarde"], "tip": "llegar tarde = 늦게 도착하다", "partnerEs": "¿Ya estás de camino?", "partnerKo": "오는 중이야?"},
      {"ko": "10분이면 도착해.", "a1": "Llego en diez minutos.", "a2": "Estoy ahí en diez minutos.", "b1": "Ya estoy de camino, en diez minutos estoy ahí.", "alts": ["Llego en 10 minutos"], "tip": "en + 시간 = ~ 후에, ~이면", "partnerEs": "¿Cuánto te falta?", "partnerKo": "얼마나 남았어?"},
      {"ko": "오늘은 못 갈 것 같아.", "a1": "Hoy no puedo ir.", "a2": "Lo siento, hoy no voy a poder ir.", "b1": "Lo siento mucho, me ha surgido algo y no voy a poder ir.", "alts": ["No puedo ir hoy"], "tip": "me ha surgido algo = 일이 생겼다", "partnerEs": "¿Vienes esta noche a la cena?", "partnerKo": "오늘 저녁 식사에 와?"},
      {"ko": "다른 날로 바꿔도 될까?", "a1": "¿Puede ser otro día?", "a2": "¿Podemos dejarlo para otro día?", "b1": "¿Te importa si lo dejamos para otro día?", "alts": ["¿Lo dejamos para otro día?"], "tip": "dejarlo para = ~로 미루다", "partnerEs": "Vaya, ¿entonces no puedes?", "partnerKo": "저런, 그럼 못 와?"}
    ],
    "vocab": [{"es": "tarde", "ko": "늦게"}, {"es": "de camino", "ko": "가는 중"}, {"es": "otro día", "ko": "다른 날"}, {"es": "lo siento", "ko": "미안해"}],
    "freeTalk": {"openingEs": "Oye, ¿sigue en pie lo de esta tarde?", "openingKo": "야, 오늘 오후 약속 그대로지?"}
  },
  {
    "id": "p003",
    "added": "2026-12-25",
    "icon": "🍻",
    "title": "주말 계획",
    "theme": "친구",
    "goalKo": "주말에 뭐 할지 이야기하고 함께하자고 하기",
    "patterns": [
      {"ko": "이번 주말에 뭐 해?", "a1": "¿Qué haces este finde?", "a2": "¿Qué vas a hacer este fin de semana?", "b1": "¿Tienes algún plan para este fin de semana?", "alts": ["¿Qué haces este fin de semana?"], "tip": "finde = fin de semana의 줄임말", "partnerEs": "¡Por fin es viernes!", "partnerKo": "드디어 금요일이다!"},
      {"ko": "집에서 쉬려고.", "a1": "Voy a descansar en casa.", "a2": "Creo que me voy a quedar en casa descansando.", "b1": "Me apetece quedarme en casa y descansar, sin más.", "alts": ["Me quedo en casa"], "tip": "quedarse en casa = 집에 있다", "partnerEs": "¿Vas a salir el sábado?", "partnerKo": "토요일에 나갈 거야?"},
      {"ko": "같이 갈래?", "a1": "¿Vienes conmigo?", "a2": "¿Te apetece venir conmigo?", "b1": "¿Por qué no te vienes con nosotros?", "alts": ["¿Quieres venir?", "¿Te vienes?"], "tip": "te apetece = ~하고 싶어? (스페인에서 아주 자주 씀)", "partnerEs": "¿Así que vas a un concierto?", "partnerKo": "그래서 콘서트 간다고?"},
      {"ko": "좋은 생각이야!", "a1": "¡Buena idea!", "a2": "¡Me parece muy buena idea!", "b1": "¡Qué buena idea, me apunto sin dudarlo!", "alts": ["¡Qué buena idea!"], "tip": "me apunto = 나도 낄래", "partnerEs": "¿Y si hacemos una barbacoa?", "partnerKo": "바비큐 하면 어때?"}
    ],
    "vocab": [{"es": "fin de semana", "ko": "주말"}, {"es": "descansar", "ko": "쉬다"}, {"es": "concierto", "ko": "콘서트"}, {"es": "plan", "ko": "계획"}],
    "freeTalk": {"openingEs": "¡Por fin es viernes! ¿Qué planes tienes?", "openingKo": "드디어 금요일이야! 무슨 계획 있어?"}
  },
  {
    "id": "p004",
    "added": "2026-12-25",
    "icon": "💼",
    "title": "직장에서 인사",
    "theme": "직장",
    "goalKo": "동료에게 자기소개하고 말 트기",
    "patterns": [
      {"ko": "저는 새로 왔어요.", "a1": "Soy nuevo aquí.", "a2": "Soy nuevo, empecé esta semana.", "b1": "Acabo de incorporarme al equipo esta misma semana.", "alts": ["Soy nueva aquí", "Soy nueva, empecé esta semana"], "tip": "여성은 nuevo 대신 nueva", "partnerEs": "Hola, no te había visto antes.", "partnerKo": "안녕하세요, 처음 뵙네요."},
      {"ko": "저는 마케팅 팀에서 일해요.", "a1": "Trabajo en marketing.", "a2": "Trabajo en el equipo de marketing.", "b1": "Estoy en el equipo de marketing, en la tercera planta.", "alts": ["Estoy en marketing"], "tip": "trabajar en = ~에서 일하다", "partnerEs": "¿En qué departamento trabajas?", "partnerKo": "어느 부서에서 일해요?"},
      {"ko": "무슨 일을 하세요?", "a1": "¿En qué trabajas?", "a2": "¿A qué te dedicas?", "b1": "¿Y tú a qué te dedicas exactamente?", "alts": ["¿Qué haces?", "¿Cuál es tu trabajo?"], "tip": "a qué te dedicas = 직업을 묻는 가장 흔한 말", "partnerEs": "Yo llevo cinco años en esta empresa.", "partnerKo": "저는 이 회사에 5년 있었어요."},
      {"ko": "잘 부탁드려요.", "a1": "Encantado de conocerte.", "a2": "Encantado, espero que trabajemos bien juntos.", "b1": "Encantado de conocerte, seguro que trabajaremos muy bien juntos.", "alts": ["Mucho gusto", "Encantada de conocerte"], "tip": "여성은 encantada", "partnerEs": "Bienvenido al equipo. Soy Laura.", "partnerKo": "팀에 온 걸 환영해요. 저는 라우라예요."}
    ],
    "vocab": [{"es": "equipo", "ko": "팀"}, {"es": "empresa", "ko": "회사"}, {"es": "nuevo", "ko": "새로운"}, {"es": "trabajo", "ko": "일"}],
    "freeTalk": {"openingEs": "Hola, creo que no nos conocemos. ¿Eres nuevo?", "openingKo": "안녕하세요, 우리 처음 보는 것 같은데요. 새로 왔어요?"}
  },
  {
    "id": "p005",
    "added": "2026-12-25",
    "icon": "🗓️",
    "title": "회의에서 말하기",
    "theme": "직장",
    "goalKo": "회의 중 의견을 내고 확인하기",
    "patterns": [
      {"ko": "질문이 하나 있어요.", "a1": "Tengo una pregunta.", "a2": "Perdona, tengo una pregunta.", "b1": "Antes de seguir, me gustaría hacer una pregunta.", "alts": ["Una pregunta"], "tip": "hacer una pregunta = 질문하다", "partnerEs": "¿Todo claro hasta aquí?", "partnerKo": "여기까지 다 이해됐나요?"},
      {"ko": "저도 같은 생각이에요.", "a1": "Estoy de acuerdo.", "a2": "Estoy totalmente de acuerdo contigo.", "b1": "Yo lo veo igual, estoy totalmente de acuerdo contigo.", "alts": ["Pienso lo mismo"], "tip": "estar de acuerdo = 동의하다", "partnerEs": "Creo que necesitamos más tiempo.", "partnerKo": "시간이 더 필요할 것 같아요."},
      {"ko": "언제까지 해야 하나요?", "a1": "¿Para cuándo es?", "a2": "¿Para cuándo lo necesitas?", "b1": "¿Para cuándo tendría que estar terminado?", "alts": ["¿Cuándo es la fecha límite?"], "tip": "para cuándo = 언제까지", "partnerEs": "Hay que preparar el informe.", "partnerKo": "보고서를 준비해야 해요."},
      {"ko": "내일 이메일로 보내 드릴게요.", "a1": "Lo envío mañana.", "a2": "Te lo envío mañana por correo.", "b1": "Mañana mismo te lo mando por correo electrónico.", "alts": ["Te lo mando mañana", "Mañana te lo envío"], "tip": "te lo envío = 너에게 그것을 보낼게", "partnerEs": "¿Me puedes pasar el documento?", "partnerKo": "그 문서 좀 보내 줄 수 있어요?"}
    ],
    "vocab": [{"es": "reunión", "ko": "회의"}, {"es": "pregunta", "ko": "질문"}, {"es": "informe", "ko": "보고서"}, {"es": "correo", "ko": "이메일"}],
    "freeTalk": {"openingEs": "Bueno, empezamos la reunión. ¿Alguna novedad?", "openingKo": "자, 회의 시작합시다. 새로운 소식 있나요?"}
  },
  {
    "id": "p006",
    "added": "2026-12-25",
    "icon": "🙋",
    "title": "도움 부탁하기",
    "theme": "직장",
    "goalKo": "동료에게 정중하게 도움을 청하고 고마워하기",
    "patterns": [
      {"ko": "잠깐 시간 있어?", "a1": "¿Tienes un momento?", "a2": "Perdona, ¿tienes un momento?", "b1": "Perdona que te moleste, ¿tienes un momento?", "alts": ["¿Tienes un minuto?"], "tip": "perdona que te moleste = 방해해서 미안한데", "partnerEs": "Dime, ¿qué necesitas?", "partnerKo": "말해 봐, 뭐가 필요해?"},
      {"ko": "이거 어떻게 하는지 알려 줄래?", "a1": "¿Cómo se hace esto?", "a2": "¿Me explicas cómo se hace esto?", "b1": "¿Te importaría explicarme cómo se hace esto?", "alts": ["¿Me puedes explicar esto?"], "tip": "cómo se hace = 어떻게 하는지", "partnerEs": "¿Has usado antes este programa?", "partnerKo": "이 프로그램 전에 써 봤어?"},
      {"ko": "컴퓨터가 안 돼요.", "a1": "No funciona el ordenador.", "a2": "Mi ordenador no funciona bien.", "b1": "Mi ordenador lleva toda la mañana sin funcionar bien.", "alts": ["El ordenador no funciona"], "tip": "스페인은 ordenador, 중남미는 computadora", "partnerEs": "¿Qué te pasa?", "partnerKo": "무슨 일이야?"},
      {"ko": "덕분에 살았어!", "a1": "¡Me has salvado!", "a2": "¡Muchas gracias, me has salvado!", "b1": "¡No sabes cuánto te lo agradezco, me has salvado la vida!", "alts": ["¡Me salvaste!"], "tip": "salvar = 구하다", "partnerEs": "Ya está, ya funciona.", "partnerKo": "됐어, 이제 작동해."}
    ],
    "vocab": [{"es": "momento", "ko": "잠깐"}, {"es": "ordenador", "ko": "컴퓨터"}, {"es": "ayuda", "ko": "도움"}, {"es": "funcionar", "ko": "작동하다"}],
    "freeTalk": {"openingEs": "¿Todo bien? Te veo un poco perdido.", "openingKo": "괜찮아? 좀 헤매는 것 같네."}
  },
  {
    "id": "p007",
    "added": "2026-12-25",
    "icon": "🏋️",
    "title": "헬스장에서",
    "theme": "운동",
    "goalKo": "기구를 쓰고 운동 이야기 나누기",
    "patterns": [
      {"ko": "이거 쓰고 계세요?", "a1": "¿Estás usando esto?", "a2": "Perdona, ¿estás usando esta máquina?", "b1": "Perdona, ¿te queda mucho con esta máquina?", "alts": ["¿Usas esto?"], "tip": "estar + -ando = ~하는 중이다", "partnerEs": "Hola, dime.", "partnerKo": "안녕하세요, 말씀하세요."},
      {"ko": "몇 세트 남았어요?", "a1": "¿Cuántas series te quedan?", "a2": "Perdona, ¿cuántas series te quedan?", "b1": "¿Cuántas series te quedan todavía en esta máquina?", "alts": ["¿Te quedan muchas?"], "tip": "serie = 세트, te quedan = 너에게 남아 있다", "partnerEs": "Sí, todavía la estoy usando.", "partnerKo": "네, 아직 쓰고 있어요."},
      {"ko": "번갈아 할까요?", "a1": "¿Nos turnamos?", "a2": "¿Te parece si nos turnamos?", "b1": "Si no te importa, podemos ir turnándonos.", "alts": ["¿Podemos turnarnos?"], "tip": "turnarse = 번갈아 하다", "partnerEs": "Me quedan tres series más.", "partnerKo": "세 세트 더 남았어요."},
      {"ko": "일주일에 세 번 운동해요.", "a1": "Entreno tres veces por semana.", "a2": "Suelo entrenar tres veces por semana.", "b1": "Intento entrenar por lo menos tres veces a la semana.", "alts": ["Entreno tres veces a la semana"], "tip": "veces por semana = 일주일에 ~번", "partnerEs": "¿Vienes mucho al gimnasio?", "partnerKo": "헬스장에 자주 와요?"}
    ],
    "vocab": [{"es": "gimnasio", "ko": "헬스장"}, {"es": "máquina", "ko": "기구"}, {"es": "serie", "ko": "세트"}, {"es": "entrenar", "ko": "운동하다"}],
    "freeTalk": {"openingEs": "¡Hola! ¿Hoy qué toca entrenar?", "openingKo": "안녕! 오늘은 무슨 운동 하는 날이야?"}
  },
  {
    "id": "p008",
    "added": "2026-12-25",
    "icon": "🏃",
    "title": "운동 후 몸 상태",
    "theme": "운동",
    "goalKo": "운동하고 나서 몸 상태를 말하기",
    "patterns": [
      {"ko": "너무 힘들어.", "a1": "Estoy muy cansado.", "a2": "Estoy agotado, no puedo más.", "b1": "Estoy hecho polvo, hoy he entrenado muchísimo.", "alts": ["Estoy muy cansada", "Estoy agotada, no puedo más"], "tip": "estar hecho polvo = 녹초가 되다", "partnerEs": "¿Seguimos un poco más?", "partnerKo": "조금 더 할까?"},
      {"ko": "다리가 아파요.", "a1": "Me duelen las piernas.", "a2": "Me duelen mucho las piernas.", "b1": "Me duelen tanto las piernas que casi no puedo andar.", "alts": ["Me duele la pierna"], "tip": "복수(piernas)라서 duelen", "partnerEs": "¿Te pasa algo? Caminas raro.", "partnerKo": "무슨 일 있어? 걸음이 이상해."},
      {"ko": "물 좀 마실게.", "a1": "Voy a beber agua.", "a2": "Espera, voy a beber un poco de agua.", "b1": "Dame un segundo, necesito beber un poco de agua.", "alts": ["Necesito agua"], "tip": "voy a + 동사원형 = ~할게", "partnerEs": "¿Otra serie?", "partnerKo": "한 세트 더?"},
      {"ko": "그래도 기분은 좋아.", "a1": "Pero me siento bien.", "a2": "Aun así, me siento muy bien.", "b1": "A pesar de todo, después de entrenar me siento genial.", "alts": ["Me siento bien"], "tip": "aun así = 그래도", "partnerEs": "Estás sudando muchísimo.", "partnerKo": "너 땀 엄청 난다."}
    ],
    "vocab": [{"es": "cansado", "ko": "피곤한"}, {"es": "pierna", "ko": "다리"}, {"es": "agua", "ko": "물"}, {"es": "sudar", "ko": "땀 흘리다"}],
    "freeTalk": {"openingEs": "¿Qué tal el entrenamiento de hoy?", "openingKo": "오늘 운동 어땠어?"}
  },
  {
    "id": "p009",
    "added": "2026-12-25",
    "icon": "🛄",
    "title": "짐이 안 나왔을 때",
    "theme": "여행 문제",
    "goalKo": "공항에서 짐 문제 해결하기",
    "patterns": [
      {"ko": "제 가방이 안 나왔어요.", "a1": "Mi maleta no está.", "a2": "Mi maleta no ha llegado.", "b1": "Llevo una hora esperando y mi maleta no ha salido.", "alts": ["No encuentro mi maleta"], "tip": "maleta = 여행 가방", "partnerEs": "Buenas tardes, ¿qué ha pasado?", "partnerKo": "안녕하세요, 무슨 일이세요?"},
      {"ko": "검은색이고 커요.", "a1": "Es negra y grande.", "a2": "Es una maleta negra bastante grande.", "b1": "Es una maleta negra, grande, con una cinta roja.", "alts": ["Es grande y negra"], "tip": "maleta가 여성형이라 negra", "partnerEs": "¿Cómo es su maleta?", "partnerKo": "가방이 어떻게 생겼나요?"},
      {"ko": "언제 받을 수 있나요?", "a1": "¿Cuándo llega?", "a2": "¿Cuándo la voy a recibir?", "b1": "¿Cuándo cree que podré recibirla?", "alts": ["¿Cuándo puedo recibirla?"], "tip": "la = 그것(maleta)을", "partnerEs": "Su maleta está todavía en París.", "partnerKo": "가방이 아직 파리에 있어요."},
      {"ko": "호텔로 보내 주실 수 있나요?", "a1": "¿Al hotel, por favor?", "a2": "¿Pueden enviarla a mi hotel?", "b1": "¿Sería posible que me la enviaran al hotel?", "alts": ["¿Puede enviarla al hotel?"], "tip": "enviar a = ~로 보내다", "partnerEs": "Llega mañana por la mañana.", "partnerKo": "내일 아침에 도착해요."}
    ],
    "vocab": [{"es": "maleta", "ko": "여행 가방"}, {"es": "vuelo", "ko": "비행기 편"}, {"es": "hotel", "ko": "호텔"}, {"es": "mañana", "ko": "내일"}],
    "freeTalk": {"openingEs": "Buenas tardes. ¿En qué puedo ayudarle?", "openingKo": "안녕하세요. 무엇을 도와드릴까요?"}
  },
  {
    "id": "p010",
    "added": "2026-12-25",
    "icon": "🆘",
    "title": "길에서 곤란할 때",
    "theme": "여행 문제",
    "goalKo": "잃어버리거나 다쳤을 때 도움 청하기",
    "patterns": [
      {"ko": "휴대폰을 잃어버렸어요.", "a1": "He perdido mi móvil.", "a2": "Creo que he perdido el móvil.", "b1": "He perdido el móvil y no sé dónde puede estar.", "alts": ["Perdí mi móvil", "He perdido el móvil"], "tip": "스페인은 móvil, 중남미는 celular", "partnerEs": "¿Qué le pasa?", "partnerKo": "무슨 일이세요?"},
      {"ko": "경찰서가 어디예요?", "a1": "¿Dónde está la policía?", "a2": "¿Dónde está la comisaría más cercana?", "b1": "¿Me podría decir dónde hay una comisaría por aquí?", "alts": ["¿Dónde hay una comisaría?"], "tip": "comisaría = 경찰서", "partnerEs": "Tiene que poner una denuncia.", "partnerKo": "신고를 하셔야 해요."},
      {"ko": "전화 좀 써도 될까요?", "a1": "¿Puedo usar su teléfono?", "a2": "Perdone, ¿puedo usar su teléfono un momento?", "b1": "¿Le importaría dejarme su teléfono un momento?", "alts": ["¿Puedo llamar?"], "tip": "puedo + 동사원형 = ~해도 될까요?", "partnerEs": "¿Quiere llamar a alguien?", "partnerKo": "누구한테 전화하시겠어요?"},
      {"ko": "제발 도와주세요.", "a1": "Ayúdeme, por favor.", "a2": "¿Puede ayudarme, por favor?", "b1": "Por favor, necesito que alguien me ayude.", "alts": ["Necesito ayuda"], "tip": "ayudar = 돕다", "partnerEs": "¿Está usted bien?", "partnerKo": "괜찮으세요?"}
    ],
    "vocab": [{"es": "móvil", "ko": "휴대폰"}, {"es": "policía", "ko": "경찰"}, {"es": "comisaría", "ko": "경찰서"}, {"es": "perder", "ko": "잃어버리다"}],
    "freeTalk": {"openingEs": "¿Está bien? ¿Necesita ayuda?", "openingKo": "괜찮으세요? 도움이 필요하세요?"}
  },
  {
    "id": "p011",
    "added": "2026-12-25",
    "icon": "🚆",
    "title": "기차가 늦을 때",
    "theme": "여행 문제",
    "goalKo": "연착·환승 문제 묻기",
    "patterns": [
      {"ko": "기차가 늦어지나요?", "a1": "¿El tren llega tarde?", "a2": "¿El tren va con retraso?", "b1": "¿Sabe si el tren va con mucho retraso?", "alts": ["¿Hay retraso?"], "tip": "con retraso = 지연되어", "partnerEs": "Buenos días, dígame.", "partnerKo": "안녕하세요, 말씀하세요."},
      {"ko": "다음 기차는 몇 시예요?", "a1": "¿A qué hora es el próximo?", "a2": "¿A qué hora sale el próximo tren?", "b1": "¿Me puede decir a qué hora sale el próximo tren?", "alts": ["¿Cuándo sale el próximo tren?"], "tip": "próximo = 다음의", "partnerEs": "Este tren está cancelado.", "partnerKo": "이 열차는 취소됐어요."},
      {"ko": "환승을 놓쳤어요.", "a1": "He perdido el tren.", "a2": "He perdido la conexión.", "b1": "Por culpa del retraso he perdido la conexión.", "alts": ["Perdí la conexión"], "tip": "perder el tren = 기차를 놓치다", "partnerEs": "¿Cuál es el problema?", "partnerKo": "어떤 문제가 있으세요?"},
      {"ko": "표를 바꿀 수 있나요?", "a1": "¿Puedo cambiar el billete?", "a2": "¿Puedo cambiar el billete para mañana?", "b1": "¿Sería posible cambiar el billete sin pagar más?", "alts": ["Quiero cambiar el billete"], "tip": "스페인은 billete, 중남미는 boleto", "partnerEs": "Hoy ya no hay más trenes.", "partnerKo": "오늘은 열차가 더 없어요."}
    ],
    "vocab": [{"es": "billete", "ko": "표"}, {"es": "retraso", "ko": "지연"}, {"es": "próximo", "ko": "다음의"}, {"es": "andén", "ko": "승강장"}],
    "freeTalk": {"openingEs": "Atención: el tren con destino Sevilla va con retraso.", "openingKo": "안내 말씀드립니다. 세비야행 열차가 지연되고 있습니다."}
  },
  {
    "id": "p012",
    "added": "2026-12-25",
    "icon": "🏠",
    "title": "친구 집 초대",
    "theme": "친구",
    "goalKo": "초대받아 방문하고 고맙다고 하기",
    "patterns": [
      {"ko": "초대해 줘서 고마워.", "a1": "Gracias por invitarme.", "a2": "Muchas gracias por invitarme a tu casa.", "b1": "Te agradezco mucho que me hayas invitado.", "alts": ["Gracias por la invitación"], "tip": "gracias por + 동사원형 = ~해 줘서 고마워", "partnerEs": "¡Bienvenido! Pasa.", "partnerKo": "어서 와! 들어와."},
      {"ko": "이거 네 거야.", "a1": "Esto es para ti.", "a2": "Te he traído un regalito.", "b1": "He traído un detalle, espero que te guste.", "alts": ["Es para ti"], "tip": "detalle = 작은 선물", "partnerEs": "¡Qué bien que hayas venido!", "partnerKo": "와 줘서 정말 좋다!"},
      {"ko": "집이 정말 예쁘다.", "a1": "¡Qué casa tan bonita!", "a2": "Me encanta tu casa, es muy bonita.", "b1": "Tienes una casa preciosa, me encanta cómo la has decorado.", "alts": ["Tu casa es muy bonita"], "tip": "qué + 명사 + tan + 형용사 = 정말 ~하다", "partnerEs": "Y este es el salón.", "partnerKo": "그리고 여기가 거실이야."},
      {"ko": "내가 뭐 도와줄까?", "a1": "¿Te ayudo?", "a2": "¿Te ayudo con algo?", "b1": "¿Quieres que te eche una mano con algo?", "alts": ["¿Necesitas ayuda?"], "tip": "echar una mano = 도와주다", "partnerEs": "Voy a preparar la cena.", "partnerKo": "저녁 준비할게."}
    ],
    "vocab": [{"es": "casa", "ko": "집"}, {"es": "regalo", "ko": "선물"}, {"es": "salón", "ko": "거실"}, {"es": "cena", "ko": "저녁 식사"}],
    "freeTalk": {"openingEs": "¡Hola! Pasa, pasa. Estás en tu casa.", "openingKo": "안녕! 들어와, 들어와. 네 집처럼 편하게 있어."}
  },
  {
    "id": "p013",
    "added": "2026-12-25",
    "icon": "🎬",
    "title": "영화와 드라마",
    "theme": "취미",
    "goalKo": "재밌게 본 것 이야기하기",
    "patterns": [
      {"ko": "이 드라마 봤어?", "a1": "¿Has visto esta serie?", "a2": "¿Has visto ya esta serie?", "b1": "¿Has llegado a ver esta serie de la que todos hablan?", "alts": ["¿Viste esta serie?"], "tip": "serie = 드라마(시리즈)", "partnerEs": "Anoche no sabía qué ver.", "partnerKo": "어젯밤에 뭘 볼지 모르겠더라."},
      {"ko": "정말 재미있었어.", "a1": "Me ha gustado mucho.", "a2": "Me ha encantado, es muy divertida.", "b1": "Me ha enganchado tanto que la vi entera en un día.", "alts": ["Me gustó mucho"], "tip": "enganchar = 푹 빠지게 하다", "partnerEs": "¿Y qué te ha parecido?", "partnerKo": "그래서 어땠어?"},
      {"ko": "결말은 말하지 마!", "a1": "¡No me digas el final!", "a2": "¡No me cuentes el final, por favor!", "b1": "¡Ni se te ocurra contarme cómo termina!", "alts": ["¡No me cuentes el final!"], "tip": "no + 접속법 = ~하지 마", "partnerEs": "Al final resulta que el padre...", "partnerKo": "마지막에 알고 보니 아빠가..."},
      {"ko": "나는 코미디를 더 좋아해.", "a1": "Prefiero las comedias.", "a2": "A mí me gustan más las comedias.", "b1": "Yo soy más de comedias que de películas de miedo.", "alts": ["Me gustan más las comedias"], "tip": "soy más de ... = 난 ~파야", "partnerEs": "¿Vemos una de miedo?", "partnerKo": "공포 영화 볼까?"}
    ],
    "vocab": [{"es": "serie", "ko": "드라마"}, {"es": "película", "ko": "영화"}, {"es": "final", "ko": "결말"}, {"es": "divertido", "ko": "재미있는"}],
    "freeTalk": {"openingEs": "Estoy buscando algo para ver. ¿Me recomiendas algo?", "openingKo": "볼 만한 거 찾고 있어. 추천해 줄래?"}
  },
  {
    "id": "p014",
    "added": "2026-12-25",
    "icon": "🎵",
    "title": "음악 이야기",
    "theme": "취미",
    "goalKo": "좋아하는 음악과 취향 말하기",
    "patterns": [
      {"ko": "어떤 음악 좋아해?", "a1": "¿Qué música te gusta?", "a2": "¿Qué tipo de música te gusta?", "b1": "¿Qué tipo de música sueles escuchar?", "alts": ["¿Qué música escuchas?"], "tip": "qué tipo de = 어떤 종류의", "partnerEs": "Siempre llevo los auriculares puestos.", "partnerKo": "난 항상 이어폰을 끼고 있어."},
      {"ko": "이 노래 정말 좋아해.", "a1": "Me encanta esta canción.", "a2": "Me encanta esta canción, la escucho mucho.", "b1": "Me encanta esta canción, no me canso de escucharla.", "alts": ["Me gusta mucho esta canción"], "tip": "encantar은 gustar보다 강한 표현", "partnerEs": "¿Conoces esta canción?", "partnerKo": "이 노래 알아?"},
      {"ko": "누가 부른 거야?", "a1": "¿Quién canta?", "a2": "¿De quién es esta canción?", "b1": "¿Sabes quién canta esta canción?", "alts": ["¿Quién la canta?"], "tip": "de quién = 누구의", "partnerEs": "Escucha esto, te va a gustar.", "partnerKo": "이거 들어 봐, 마음에 들 거야."},
      {"ko": "가사를 다 못 알아듣겠어.", "a1": "No entiendo la letra.", "a2": "No entiendo toda la letra.", "b1": "Me gusta, aunque no entiendo toda la letra.", "alts": ["No entiendo bien la letra"], "tip": "letra = 가사 (원래 뜻은 글자)", "partnerEs": "Es en español. ¿La entiendes?", "partnerKo": "스페인어 노래야. 알아듣겠어?"}
    ],
    "vocab": [{"es": "canción", "ko": "노래"}, {"es": "letra", "ko": "가사"}, {"es": "cantar", "ko": "노래하다"}, {"es": "escuchar", "ko": "듣다"}],
    "freeTalk": {"openingEs": "¿Qué estás escuchando?", "openingKo": "뭐 듣고 있어?"}
  },
  {
    "id": "p015",
    "added": "2026-12-25",
    "icon": "🌦️",
    "title": "날씨로 말 걸기",
    "theme": "일상",
    "goalKo": "날씨 이야기로 자연스럽게 대화 시작하기",
    "patterns": [
      {"ko": "오늘 정말 덥다.", "a1": "¡Qué calor hace!", "a2": "Hoy hace muchísimo calor.", "b1": "¡Qué calor hace hoy, no se puede ni respirar!", "alts": ["Hace mucho calor"], "tip": "날씨는 hacer 동사로: hace calor / hace frío", "partnerEs": "Uf, voy a abrir la ventana.", "partnerKo": "으, 창문 좀 열게."},
      {"ko": "비가 올 것 같아.", "a1": "Va a llover.", "a2": "Parece que va a llover.", "b1": "Tiene pinta de que va a llover en cualquier momento.", "alts": ["Creo que va a llover"], "tip": "tener pinta de = ~해 보이다", "partnerEs": "Mira qué nubes.", "partnerKo": "저 구름 좀 봐."},
      {"ko": "우산을 안 가져왔어.", "a1": "No tengo paraguas.", "a2": "No he traído paraguas.", "b1": "Vaya, justo hoy no he traído paraguas.", "alts": ["No traje paraguas"], "tip": "paraguas = 우산 (단수도 s로 끝남)", "partnerEs": "Ha empezado a llover.", "partnerKo": "비 오기 시작했어."},
      {"ko": "나는 봄이 제일 좋아.", "a1": "Me gusta la primavera.", "a2": "La primavera es mi estación favorita.", "b1": "De todas las estaciones, la que más me gusta es la primavera.", "alts": ["Prefiero la primavera"], "tip": "estación = 계절 (역이라는 뜻도 있음)", "partnerEs": "¿Te gusta el verano?", "partnerKo": "여름 좋아해?"}
    ],
    "vocab": [{"es": "calor", "ko": "더위"}, {"es": "lluvia", "ko": "비"}, {"es": "paraguas", "ko": "우산"}, {"es": "primavera", "ko": "봄"}],
    "freeTalk": {"openingEs": "¡Vaya tiempo que hace hoy!", "openingKo": "오늘 날씨 참!"}
  },
  {
    "id": "p016",
    "added": "2026-12-25",
    "icon": "😊",
    "title": "기분 말하기",
    "theme": "일상",
    "goalKo": "기쁨·걱정·놀람을 자연스럽게 표현하기",
    "patterns": [
      {"ko": "나 정말 기뻐!", "a1": "¡Estoy muy contento!", "a2": "¡Qué alegría, estoy muy contento!", "b1": "¡No te imaginas lo contento que estoy!", "alts": ["¡Estoy muy contenta!", "¡Estoy muy feliz!"], "tip": "여성은 contenta", "partnerEs": "¿Has aprobado el examen?", "partnerKo": "시험 합격했어?"},
      {"ko": "조금 걱정돼.", "a1": "Estoy un poco preocupado.", "a2": "Estoy un poco preocupado por el trabajo.", "b1": "Me preocupa un poco cómo va a salir todo.", "alts": ["Estoy un poco preocupada", "Me preocupa un poco"], "tip": "preocupado por = ~가 걱정되는", "partnerEs": "Te veo muy serio. ¿Estás bien?", "partnerKo": "표정이 심각하네. 괜찮아?"},
      {"ko": "진짜? 말도 안 돼!", "a1": "¿En serio?", "a2": "¿En serio? ¡No me lo puedo creer!", "b1": "¿Lo dices en serio? ¡Es increíble!", "alts": ["¿De verdad?", "¡No me digas!"], "tip": "en serio = 진심으로, 정말로", "partnerEs": "¡Me caso en junio!", "partnerKo": "나 6월에 결혼해!"},
      {"ko": "너무 신경 쓰지 마.", "a1": "No te preocupes.", "a2": "No te preocupes, no pasa nada.", "b1": "No le des más vueltas, ya verás como todo sale bien.", "alts": ["No pasa nada"], "tip": "dar vueltas a = 계속 곱씹다", "partnerEs": "Creo que lo he hecho fatal.", "partnerKo": "나 완전 망친 것 같아."}
    ],
    "vocab": [{"es": "contento", "ko": "기쁜"}, {"es": "preocupado", "ko": "걱정되는"}, {"es": "en serio", "ko": "정말로"}, {"es": "feliz", "ko": "행복한"}],
    "freeTalk": {"openingEs": "Te noto diferente hoy. ¿Qué te pasa?", "openingKo": "오늘 좀 달라 보여. 무슨 일 있어?"}
  },
  {
    "id": "p017",
    "added": "2026-12-25",
    "icon": "🤔",
    "title": "의견 말하기",
    "theme": "대화 기술",
    "goalKo": "찬성·반대·생각을 부드럽게 말하기",
    "patterns": [
      {"ko": "내 생각에는 좋은 것 같아.", "a1": "Creo que está bien.", "a2": "A mí me parece bien.", "b1": "Desde mi punto de vista, me parece una buena opción.", "alts": ["Me parece bien"], "tip": "me parece = 내가 보기엔", "partnerEs": "¿Qué te parece este piso?", "partnerKo": "이 집 어떤 것 같아?"},
      {"ko": "꼭 그렇지는 않아.", "a1": "No siempre.", "a2": "No estoy muy de acuerdo.", "b1": "Bueno, yo no lo veo exactamente así.", "alts": ["No creo", "No estoy de acuerdo"], "tip": "부드럽게 반대할 때 Bueno,로 시작", "partnerEs": "Vivir solo es siempre mejor.", "partnerKo": "혼자 사는 게 항상 더 좋아."},
      {"ko": "상황에 따라 달라.", "a1": "Depende.", "a2": "Depende de la situación.", "b1": "Eso depende mucho de la situación de cada uno.", "alts": ["Depende de muchas cosas"], "tip": "depender de = ~에 달려 있다", "partnerEs": "¿Es mejor alquilar o comprar?", "partnerKo": "빌리는 게 나아, 사는 게 나아?"},
      {"ko": "네 말이 맞아.", "a1": "Tienes razón.", "a2": "Sí, tienes toda la razón.", "b1": "Ahora que lo dices, tienes toda la razón.", "alts": ["Es verdad"], "tip": "tener razón = 말이 맞다", "partnerEs": "Es demasiado caro para nosotros.", "partnerKo": "우리한테는 너무 비싸."}
    ],
    "vocab": [{"es": "opinión", "ko": "의견"}, {"es": "razón", "ko": "이유, 옳음"}, {"es": "depende", "ko": "상황에 따라 다름"}, {"es": "mejor", "ko": "더 좋은"}],
    "freeTalk": {"openingEs": "A ver, ¿tú qué opinas de esto?", "openingKo": "어디 보자, 넌 이거 어떻게 생각해?"}
  },
  {
    "id": "p018",
    "added": "2026-12-25",
    "icon": "🔁",
    "title": "못 알아들었을 때",
    "theme": "대화 기술",
    "goalKo": "대화를 끊지 않고 되묻기",
    "patterns": [
      {"ko": "다시 한번 말해 줄래?", "a1": "¿Puedes repetir?", "a2": "¿Puedes repetirlo, por favor?", "b1": "Perdona, ¿te importa repetírmelo una vez más?", "alts": ["¿Otra vez, por favor?"], "tip": "repetir = 반복하다", "partnerEs": "Quedamos en la salida del metro.", "partnerKo": "지하철 출구에서 만나자."},
      {"ko": "그게 무슨 뜻이야?", "a1": "¿Qué significa?", "a2": "¿Qué significa esa palabra?", "b1": "¿Qué quieres decir exactamente con eso?", "alts": ["¿Qué quiere decir eso?"], "tip": "querer decir = 의미하다", "partnerEs": "¡Eso es pan comido!", "partnerKo": "그건 식은 죽 먹기지!"},
      {"ko": "스페인어로 뭐라고 해?", "a1": "¿Cómo se dice en español?", "a2": "¿Cómo se dice esto en español?", "b1": "No sé cómo se dice esto en español, ¿me ayudas?", "alts": ["¿Cómo se llama esto en español?"], "tip": "cómo se dice = 어떻게 말해요?", "partnerEs": "¿Qué buscas?", "partnerKo": "뭐 찾아?"},
      {"ko": "내가 제대로 이해한 거 맞아?", "a1": "¿Es correcto?", "a2": "¿Lo he entendido bien?", "b1": "A ver si lo he entendido bien: ¿es así?", "alts": ["¿Entiendo bien?"], "tip": "a ver si = ~인지 보자", "partnerEs": "Primero vas recto y luego subes.", "partnerKo": "먼저 직진하고 그다음에 올라가."}
    ],
    "vocab": [{"es": "repetir", "ko": "반복하다"}, {"es": "significar", "ko": "의미하다"}, {"es": "palabra", "ko": "단어"}, {"es": "entender", "ko": "이해하다"}],
    "freeTalk": {"openingEs": "Pues eso, que al final quedamos a las nueve y pico, ¿vale?", "openingKo": "그러니까, 결국 9시 조금 넘어서 보는 거야, 알았지?"}
  },
  {
    "id": "p019",
    "added": "2026-12-25",
    "icon": "💇",
    "title": "미용실에서",
    "theme": "생활",
    "goalKo": "원하는 머리 스타일 설명하기",
    "patterns": [
      {"ko": "머리를 자르고 싶어요.", "a1": "Quiero cortarme el pelo.", "a2": "Quería cortarme un poco el pelo.", "b1": "Me gustaría cortarme el pelo y cambiar un poco de estilo.", "alts": ["Quiero un corte de pelo"], "tip": "cortarse el pelo = 머리를 자르다", "partnerEs": "¿Qué te hacemos?", "partnerKo": "어떻게 해 드릴까요?"},
      {"ko": "너무 짧지 않게 해 주세요.", "a1": "No muy corto, por favor.", "a2": "No lo quiero demasiado corto, por favor.", "b1": "Córtamelo un poco, pero que no quede demasiado corto.", "alts": ["No demasiado corto"], "tip": "demasiado = 지나치게", "partnerEs": "¿Cuánto te corto?", "partnerKo": "얼마나 자를까요?"},
      {"ko": "이 사진처럼 해 주세요.", "a1": "Como en esta foto.", "a2": "Lo quiero como en esta foto.", "b1": "¿Me lo podrías dejar parecido al de esta foto?", "alts": ["Así, como en la foto"], "tip": "como = ~처럼", "partnerEs": "¿Tienes alguna idea?", "partnerKo": "생각해 둔 스타일 있어요?"},
      {"ko": "마음에 쏙 들어요!", "a1": "¡Me encanta!", "a2": "¡Me encanta cómo ha quedado!", "b1": "¡Ha quedado genial, justo como yo quería!", "alts": ["¡Me gusta mucho!"], "tip": "cómo ha quedado = 완성된 모습", "partnerEs": "¿Qué tal? ¿Te gusta?", "partnerKo": "어때요? 마음에 들어요?"}
    ],
    "vocab": [{"es": "pelo", "ko": "머리카락"}, {"es": "corto", "ko": "짧은"}, {"es": "foto", "ko": "사진"}, {"es": "estilo", "ko": "스타일"}],
    "freeTalk": {"openingEs": "Hola, siéntate. ¿Qué te hacemos hoy?", "openingKo": "안녕하세요, 앉으세요. 오늘은 어떻게 해 드릴까요?"}
  },
  {
    "id": "p020",
    "added": "2026-12-25",
    "icon": "🛠️",
    "title": "집에 문제가 생겼을 때",
    "theme": "생활",
    "goalKo": "집주인·수리 기사에게 문제 설명하기",
    "patterns": [
      {"ko": "뜨거운 물이 안 나와요.", "a1": "No hay agua caliente.", "a2": "No sale agua caliente en el baño.", "b1": "Desde ayer no sale agua caliente en toda la casa.", "alts": ["No sale agua caliente"], "tip": "agua는 여성형 (el agua caliente)", "partnerEs": "Hola, ¿qué ocurre?", "partnerKo": "안녕하세요, 무슨 일이죠?"},
      {"ko": "오늘 와 주실 수 있나요?", "a1": "¿Puede venir hoy?", "a2": "¿Puede venir hoy a verlo?", "b1": "¿Sería posible que viniera alguien hoy mismo?", "alts": ["¿Pueden venir hoy?"], "tip": "hoy mismo = 바로 오늘", "partnerEs": "Hay que mandar a un técnico.", "partnerKo": "기사님을 보내야겠네요."},
      {"ko": "비용은 누가 내나요?", "a1": "¿Quién paga?", "a2": "¿Quién tiene que pagar la reparación?", "b1": "¿La reparación corre de mi cuenta o de la suya?", "alts": ["¿Quién paga la reparación?"], "tip": "correr de mi cuenta = 내가 부담하다", "partnerEs": "La reparación cuesta ochenta euros.", "partnerKo": "수리비는 80유로예요."},
      {"ko": "이제 잘 돼요.", "a1": "Ya funciona.", "a2": "Ya funciona bien, gracias.", "b1": "Ya está arreglado, ahora funciona perfectamente.", "alts": ["Ahora funciona"], "tip": "ya = 이제, 벌써", "partnerEs": "¿Qué tal va ahora?", "partnerKo": "지금은 어때요?"}
    ],
    "vocab": [{"es": "baño", "ko": "화장실"}, {"es": "caliente", "ko": "뜨거운"}, {"es": "reparación", "ko": "수리"}, {"es": "piso", "ko": "아파트, 집"}],
    "freeTalk": {"openingEs": "Sí, dígame. ¿Hay algún problema en el piso?", "openingKo": "네, 말씀하세요. 집에 무슨 문제가 있나요?"}
  },
  {
    "id": "p021",
    "added": "2026-12-25",
    "icon": "📦",
    "title": "택배와 우체국",
    "theme": "생활",
    "goalKo": "소포를 보내고 받기",
    "patterns": [
      {"ko": "이걸 한국으로 보내고 싶어요.", "a1": "Quiero enviar esto a Corea.", "a2": "Quería enviar este paquete a Corea.", "b1": "Me gustaría enviar este paquete a Corea lo antes posible.", "alts": ["Es para Corea"], "tip": "enviar = 보내다", "partnerEs": "Buenos días, ¿qué necesita?", "partnerKo": "안녕하세요, 무엇이 필요하세요?"},
      {"ko": "얼마나 걸려요?", "a1": "¿Cuánto tarda?", "a2": "¿Cuántos días tarda en llegar?", "b1": "¿Cuánto suele tardar en llegar a Corea?", "alts": ["¿Cuánto tiempo tarda?"], "tip": "tardar en = ~하는 데 걸리다", "partnerEs": "Lo enviamos por avión.", "partnerKo": "항공편으로 보내 드려요."},
      {"ko": "택배를 찾으러 왔어요.", "a1": "Vengo a recoger un paquete.", "a2": "Hola, vengo a recoger un paquete.", "b1": "Vengo a recoger un paquete que está a mi nombre.", "alts": ["Quiero recoger un paquete"], "tip": "recoger = 찾으러 가다, 줍다", "partnerEs": "Hola, ¿en qué le ayudo?", "partnerKo": "안녕하세요, 어떻게 도와드릴까요?"},
      {"ko": "어디에 서명하면 되나요?", "a1": "¿Dónde firmo?", "a2": "¿Dónde tengo que firmar?", "b1": "¿Me puede indicar dónde tengo que firmar?", "alts": ["¿Firmo aquí?"], "tip": "firmar = 서명하다", "partnerEs": "Aquí tiene su paquete.", "partnerKo": "여기 택배 있습니다."}
    ],
    "vocab": [{"es": "paquete", "ko": "소포"}, {"es": "enviar", "ko": "보내다"}, {"es": "firmar", "ko": "서명하다"}, {"es": "recoger", "ko": "찾아오다"}],
    "freeTalk": {"openingEs": "Siguiente, por favor. ¿Qué desea?", "openingKo": "다음 분 오세요. 무엇을 도와드릴까요?"}
  },
  {
    "id": "p022",
    "added": "2026-12-25",
    "icon": "🍳",
    "title": "요리하고 먹기",
    "theme": "생활",
    "goalKo": "함께 요리하고 맛을 이야기하기",
    "patterns": [
      {"ko": "이건 어떻게 만들어?", "a1": "¿Cómo se hace?", "a2": "¿Cómo se prepara este plato?", "b1": "¿Me enseñas a preparar este plato?", "alts": ["¿Cómo lo haces?"], "tip": "enseñar a = ~하는 법을 가르쳐 주다", "partnerEs": "He hecho tortilla.", "partnerKo": "토르티야 만들었어."},
      {"ko": "소금이 조금 부족해.", "a1": "Falta sal.", "a2": "Creo que le falta un poco de sal.", "b1": "Está rico, pero yo le pondría un poco más de sal.", "alts": ["Le falta sal"], "tip": "falta = ~이 부족하다", "partnerEs": "Prueba, ¿qué tal está?", "partnerKo": "먹어 봐, 어때?"},
      {"ko": "나는 매운 음식을 잘 먹어.", "a1": "Me gusta el picante.", "a2": "A mí me gusta mucho la comida picante.", "b1": "Estoy acostumbrado a la comida picante, así que no pasa nada.", "alts": ["Me gusta la comida picante"], "tip": "picante = 매운", "partnerEs": "Cuidado, que pica un poco.", "partnerKo": "조심해, 좀 매워."},
      {"ko": "배불러, 더는 못 먹어.", "a1": "Estoy lleno.", "a2": "Estoy lleno, no puedo comer más.", "b1": "Estaba riquísimo, pero ya no me cabe nada más.", "alts": ["Estoy llena", "No puedo más"], "tip": "여성은 llena", "partnerEs": "¿Quieres un poco más?", "partnerKo": "조금 더 먹을래?"}
    ],
    "vocab": [{"es": "sal", "ko": "소금"}, {"es": "picante", "ko": "매운"}, {"es": "receta", "ko": "조리법"}, {"es": "lleno", "ko": "배부른"}],
    "freeTalk": {"openingEs": "Hoy cocinamos en casa. ¿Qué preparamos?", "openingKo": "오늘은 집에서 요리하자. 뭐 만들까?"}
  },
  {
    "id": "p023",
    "added": "2026-12-25",
    "icon": "💬",
    "title": "처음 만난 사람과",
    "theme": "만남",
    "goalKo": "공통점을 찾아 대화 이어 가기",
    "patterns": [
      {"ko": "여기 자주 와?", "a1": "¿Vienes mucho aquí?", "a2": "¿Sueles venir por aquí?", "b1": "¿Sueles venir por aquí o es la primera vez?", "alts": ["¿Vienes a menudo?"], "tip": "soler + 동사원형 = 보통 ~하다", "partnerEs": "Está muy bien este sitio, ¿no?", "partnerKo": "여기 정말 괜찮다, 그치?"},
      {"ko": "스페인에 온 지 한 달 됐어.", "a1": "Llevo un mes en España.", "a2": "Llevo un mes viviendo en España.", "b1": "Ya llevo un mes viviendo aquí y estoy encantado.", "alts": ["Estoy en España desde hace un mes"], "tip": "llevar + 기간 = ~한 지 ~되다", "partnerEs": "¿Hace mucho que estás en España?", "partnerKo": "스페인에 온 지 오래됐어?"},
      {"ko": "우리 공통점이 많네!", "a1": "¡Tenemos mucho en común!", "a2": "¡Qué bien, tenemos mucho en común!", "b1": "¡Qué casualidad, tenemos un montón de cosas en común!", "alts": ["¡Yo también!"], "tip": "en común = 공통으로", "partnerEs": "¡A mí también me encanta viajar!", "partnerKo": "나도 여행 정말 좋아해!"},
      {"ko": "번호 알려 줄래?", "a1": "¿Me das tu número?", "a2": "¿Me das tu número y hablamos?", "b1": "Si quieres, dame tu número y quedamos otro día.", "alts": ["¿Me pasas tu número?"], "tip": "dame = 나에게 줘", "partnerEs": "Me lo he pasado muy bien contigo.", "partnerKo": "너랑 정말 즐거웠어."}
    ],
    "vocab": [{"es": "número", "ko": "번호"}, {"es": "sitio", "ko": "장소"}, {"es": "viajar", "ko": "여행하다"}, {"es": "en común", "ko": "공통으로"}],
    "freeTalk": {"openingEs": "¡Hola! ¿Tú también eres amigo de Marta?", "openingKo": "안녕! 너도 마르타 친구야?"}
  },
  {
    "id": "p024",
    "added": "2026-12-25",
    "icon": "📖",
    "title": "지난 일 이야기하기",
    "theme": "경험",
    "goalKo": "어제와 예전 경험을 과거형으로 말하기",
    "patterns": [
      {"ko": "어제 친구를 만났어.", "a1": "Ayer vi a un amigo.", "a2": "Ayer quedé con un amigo.", "b1": "Ayer quedé con un amigo al que no veía desde hacía años.", "alts": ["Ayer quedé con una amiga", "Ayer vi a una amiga"], "tip": "사람 목적어 앞에는 a를 붙임", "partnerEs": "¿Qué hiciste ayer?", "partnerKo": "어제 뭐 했어?"},
      {"ko": "작년에 바르셀로나에 갔어.", "a1": "Fui a Barcelona el año pasado.", "a2": "El año pasado estuve en Barcelona.", "b1": "El año pasado pasé unos días en Barcelona y me encantó.", "alts": ["El año pasado fui a Barcelona"], "tip": "fui = ir(가다)의 과거", "partnerEs": "¿Has viajado por España?", "partnerKo": "스페인 여행해 봤어?"},
      {"ko": "어릴 때 축구를 했어.", "a1": "De niño jugaba al fútbol.", "a2": "Cuando era pequeño, jugaba al fútbol.", "b1": "Cuando era pequeño, jugaba al fútbol casi todos los días.", "alts": ["De niña jugaba al fútbol", "Cuando era pequeña, jugaba al fútbol"], "tip": "jugaba = 예전에 하곤 했다", "partnerEs": "¿Hacías deporte de pequeño?", "partnerKo": "어릴 때 운동했어?"},
      {"ko": "한 번도 안 해 봤어.", "a1": "Nunca lo he hecho.", "a2": "No lo he probado nunca.", "b1": "La verdad es que nunca he tenido la oportunidad de probarlo.", "alts": ["Nunca"], "tip": "nunca = 한 번도 ~않다", "partnerEs": "¿Has hecho surf alguna vez?", "partnerKo": "서핑해 본 적 있어?"}
    ],
    "vocab": [{"es": "ayer", "ko": "어제"}, {"es": "nunca", "ko": "한 번도 ~않다"}, {"es": "el año pasado", "ko": "작년"}, {"es": "deporte", "ko": "운동"}],
    "freeTalk": {"openingEs": "Cuéntame, ¿qué hiciste el fin de semana?", "openingKo": "말해 봐, 주말에 뭐 했어?"}
  },
  {
    "id": "p025",
    "added": "2026-12-25",
    "icon": "🌱",
    "title": "앞으로의 계획",
    "theme": "경험",
    "goalKo": "목표와 바람을 미래형으로 말하기",
    "patterns": [
      {"ko": "스페인어를 더 잘하고 싶어.", "a1": "Quiero hablar mejor español.", "a2": "Me gustaría hablar mejor español.", "b1": "Me gustaría llegar a hablar español con más soltura.", "alts": ["Quiero hablar español mejor"], "tip": "con soltura = 유창하게, 자연스럽게", "partnerEs": "¿Cuál es tu objetivo este año?", "partnerKo": "올해 목표가 뭐야?"},
      {"ko": "내년에 스페인에 갈 거야.", "a1": "Voy a España el año que viene.", "a2": "El año que viene voy a viajar a España.", "b1": "Si todo va bien, el año que viene viajaré a España.", "alts": ["El año que viene voy a España"], "tip": "el año que viene = 내년", "partnerEs": "¿Tienes algún viaje pensado?", "partnerKo": "생각해 둔 여행 있어?"},
      {"ko": "매일 조금씩 연습해.", "a1": "Practico un poco cada día.", "a2": "Intento practicar un poco cada día.", "b1": "Intento practicar aunque sea diez minutos cada día.", "alts": ["Practico todos los días"], "tip": "cada día = 매일", "partnerEs": "¡Hablas muy bien! ¿Cómo lo haces?", "partnerKo": "너 정말 잘한다! 비결이 뭐야?"},
      {"ko": "아직 결정 못 했어.", "a1": "Todavía no lo sé.", "a2": "Todavía no lo he decidido.", "b1": "Le estoy dando vueltas, pero todavía no lo he decidido.", "alts": ["Aún no lo sé"], "tip": "todavía no = 아직 ~않다", "partnerEs": "¿Vas a cambiar de trabajo?", "partnerKo": "직장 옮길 거야?"}
    ],
    "vocab": [{"es": "objetivo", "ko": "목표"}, {"es": "cada día", "ko": "매일"}, {"es": "viaje", "ko": "여행"}, {"es": "todavía", "ko": "아직"}],
    "freeTalk": {"openingEs": "¿Y qué planes tienes para el año que viene?", "openingKo": "그래서 내년 계획은 뭐야?"}
  },
  {
    "id": "p026",
    "added": "2026-12-28",
    "icon": "🗣️",
    "title": "언어 교환 모임",
    "theme": "만남",
    "goalKo": "스페인어와 한국어를 서로 가르쳐 주기로 하기",
    "patterns": [
      {"ko": "제가 한국어를 가르쳐 줄 수 있어요.", "a1": "Puedo enseñarte coreano.", "a2": "Si quieres, puedo enseñarte coreano.", "b1": "Yo podría enseñarte coreano a cambio.", "alts": ["Te puedo enseñar coreano", "Te enseño coreano"], "tip": "a cambio = 그 대신, 맞바꿔서", "partnerEs": "Quiero aprender un idioma nuevo.", "partnerKo": "새로운 언어를 배우고 싶어요."},
      {"ko": "반은 스페인어로, 반은 한국어로 해요.", "a1": "Mitad en español y mitad en coreano.", "a2": "Hablamos mitad en español y mitad en coreano.", "b1": "¿Qué te parece si hablamos mitad en español y mitad en coreano?", "alts": ["Mitad español y mitad coreano"], "tip": "mitad ... y mitad ... = 반은 ~, 반은 ~", "partnerEs": "¡Genial! ¿Y cómo lo hacemos?", "partnerKo": "좋아요! 그럼 어떻게 할까요?"},
      {"ko": "말할 때 좀 긴장돼요.", "a1": "Me pongo nervioso al hablar.", "a2": "Me pongo un poco nervioso cuando hablo.", "b1": "Todavía me pongo algo nervioso cuando tengo que hablar.", "alts": ["Me pongo nerviosa al hablar", "Me pongo un poco nerviosa cuando hablo", "Todavía me pongo algo nerviosa cuando tengo que hablar"], "tip": "여자는 nerviosa", "partnerEs": "¿Qué es lo más difícil para ti?", "partnerKo": "뭐가 제일 어려워요?"},
      {"ko": "제가 틀리면 고쳐 주세요.", "a1": "Corrígeme, por favor.", "a2": "Si me equivoco, corrígeme, por favor.", "b1": "Si digo algo mal, no dudes en corregirme.", "alts": ["Corrígeme si me equivoco"], "tip": "no dudes en ... = 망설이지 말고 ~해 줘", "partnerEs": "Tranquilidad, hablas muy bien.", "partnerKo": "걱정 마요, 아주 잘하고 있어요."}
    ],
    "vocab": [{"es": "idioma", "ko": "언어"}, {"es": "mitad", "ko": "절반"}, {"es": "coreano", "ko": "한국어"}, {"es": "error", "ko": "실수, 틀린 것"}],
    "freeTalk": {"openingEs": "¡Hola! ¿Es tu primera vez en el intercambio?", "openingKo": "안녕하세요! 언어 교환 모임은 처음이에요?"}
  },
  {
    "id": "p027",
    "added": "2026-12-28",
    "icon": "🐶",
    "title": "공원에서 만난 강아지",
    "theme": "일상",
    "goalKo": "산책하는 강아지 이야기로 말 걸기",
    "patterns": [
      {"ko": "강아지 만져 봐도 돼요?", "a1": "¿Puedo tocar al perro?", "a2": "¿Puedo acariciar a tu perro?", "b1": "¿Te importa si acaricio a tu perro?", "alts": ["¿Puedo tocarlo?", "¿Puedo acariciarlo?", "¿Puedo acariciar al perro?"], "tip": "acariciar = 쓰다듬다", "partnerEs": "Se llama Coco y es muy bueno.", "partnerKo": "이름은 코코고, 아주 순해요."},
      {"ko": "강아지가 몇 살이에요?", "a1": "¿Cuántos años tiene tu perro?", "a2": "¿Qué edad tiene tu perro?", "b1": "¿Y qué edad tiene ya tu perrito?", "alts": ["¿Cuántos años tiene?", "¿Cuántos años tiene el perro?"], "tip": "edad = 나이", "partnerEs": "Le encanta jugar, tiene mucha energía.", "partnerKo": "노는 걸 정말 좋아하고 힘이 넘쳐요."},
      {"ko": "저도 개를 키워요.", "a1": "Yo también tengo perro.", "a2": "Yo también tengo un perro en casa.", "b1": "En mi casa también tenemos un perro.", "alts": ["Yo también tengo un perro", "También tengo un perro"], "tip": "키우다는 간단히 tener로 말한다", "partnerEs": "Veo que te gustan mucho los perros.", "partnerKo": "개를 정말 좋아하시나 봐요."},
      {"ko": "하루에 두 번 산책시켜요.", "a1": "Paseo al perro dos veces al día.", "a2": "Lo saco a pasear dos veces al día.", "b1": "Suelo sacarlo a pasear un par de veces al día.", "alts": ["Lo paseo dos veces al día", "Lo saco dos veces al día"], "tip": "sacar a pasear = 산책시키다", "partnerEs": "¿Y tu perro sale mucho a la calle?", "partnerKo": "그쪽 개는 밖에 자주 나가요?"}
    ],
    "vocab": [{"es": "perro", "ko": "개"}, {"es": "parque", "ko": "공원"}, {"es": "pasear", "ko": "산책하다"}, {"es": "dos veces", "ko": "두 번"}],
    "freeTalk": {"openingEs": "¡Hola! Perdona, mi perro quiere saludarte.", "openingKo": "안녕하세요! 미안해요, 우리 개가 인사하고 싶은가 봐요."}
  },
  {
    "id": "p028",
    "added": "2026-12-28",
    "icon": "📱",
    "title": "휴대폰이 고장 났을 때",
    "theme": "생활",
    "goalKo": "수리점에서 문제를 설명하고 맡기기",
    "patterns": [
      {"ko": "휴대폰이 안 켜져요.", "a1": "Mi móvil no se enciende.", "a2": "No consigo encender el móvil.", "b1": "No hay manera de encender el móvil.", "alts": ["El móvil no se enciende", "No puedo encender el móvil"], "tip": "no hay manera de ... = 도무지 ~이 안 된다", "partnerEs": "Buenos días. ¿Qué le pasa al móvil?", "partnerKo": "안녕하세요. 휴대폰이 어디가 문제예요?"},
      {"ko": "떨어뜨려서 화면이 깨졌어요.", "a1": "Se cayó y la pantalla está rota.", "a2": "Se me cayó y se rompió la pantalla.", "b1": "Se me cayó al suelo y se me rompió la pantalla.", "alts": ["Se me ha caído y se ha roto la pantalla"], "tip": "se me cayó = (실수로) 떨어뜨렸다", "partnerEs": "¿Y qué le ha pasado a la pantalla?", "partnerKo": "화면은 어떻게 된 거예요?"},
      {"ko": "배터리가 금방 닳아요.", "a1": "La batería dura muy poco.", "a2": "La batería se gasta muy rápido.", "b1": "La batería se me agota en muy poco tiempo.", "alts": ["La batería se acaba muy rápido", "La batería no dura nada"], "tip": "durar = 오래가다, 지속되다", "partnerEs": "¿Tiene algún otro problema?", "partnerKo": "다른 문제도 있나요?"},
      {"ko": "언제 찾으러 오면 돼요?", "a1": "¿Cuándo puedo recogerlo?", "a2": "¿Cuándo puedo venir a recogerlo?", "b1": "¿A partir de cuándo podría pasar a recogerlo?", "alts": ["¿Cuándo vengo a recogerlo?", "¿Cuándo lo puedo recoger?"], "tip": "recoger = 찾으러 가다, 줍다", "partnerEs": "De acuerdo, déjelo aquí y lo arreglamos.", "partnerKo": "네, 여기 맡기시면 고쳐 드릴게요."}
    ],
    "vocab": [{"es": "pantalla", "ko": "화면"}, {"es": "batería", "ko": "배터리"}, {"es": "cargador", "ko": "충전기"}, {"es": "arreglar", "ko": "고치다"}],
    "freeTalk": {"openingEs": "Hola, cuénteme, ¿qué le pasa a su móvil?", "openingKo": "안녕하세요, 말씀해 보세요. 휴대폰이 어떻게 안 되나요?"}
  },
  {
    "id": "p029",
    "added": "2026-12-28",
    "icon": "🛍️",
    "title": "교환과 환불",
    "theme": "생활",
    "goalKo": "산 물건을 바꾸거나 돈을 돌려받기",
    "patterns": [
      {"ko": "이거 교환하고 싶어요.", "a1": "Quiero cambiar esto.", "a2": "Quería cambiar esto, por favor.", "b1": "Me gustaría cambiar esto, si es posible.", "alts": ["Quiero cambiarlo", "Quisiera cambiar esto"], "tip": "Quería ... = 공손한 부탁", "partnerEs": "Hola, ¿en qué puedo ayudarle?", "partnerKo": "안녕하세요, 무엇을 도와드릴까요?"},
      {"ko": "저한테 좀 작아요.", "a1": "Es un poco pequeño para mí.", "a2": "Me queda un poco pequeño.", "b1": "La verdad es que me queda algo pequeño.", "alts": ["Me queda pequeño", "Me queda pequeña", "Me queda un poco pequeña"], "tip": "옷이 여성형(camisa)이면 pequeña", "partnerEs": "¿Hay algún problema con la talla?", "partnerKo": "사이즈에 문제가 있나요?"},
      {"ko": "환불받을 수 있어요?", "a1": "¿Me devuelven el dinero?", "a2": "¿Me pueden devolver el dinero?", "b1": "¿Sería posible que me devolvieran el dinero?", "alts": ["¿Puede devolverme el dinero?", "¿Pueden devolverme el dinero?"], "tip": "devolver el dinero = 환불하다", "partnerEs": "Lo siento, no nos queda una talla más grande.", "partnerKo": "죄송하지만 더 큰 사이즈가 없어요."},
      {"ko": "영수증 여기 있어요.", "a1": "Aquí tiene el ticket.", "a2": "Sí, aquí tiene el ticket de compra.", "b1": "Claro, aquí le dejo el ticket de compra.", "alts": ["Aquí está el ticket", "Aquí tiene el recibo"], "tip": "스페인 가게의 영수증은 ticket(tique)", "partnerEs": "¿Ha traído el ticket?", "partnerKo": "영수증 가져오셨어요?"}
    ],
    "vocab": [{"es": "talla", "ko": "옷 사이즈"}, {"es": "ticket", "ko": "영수증"}, {"es": "dinero", "ko": "돈"}, {"es": "devolver", "ko": "돌려주다"}],
    "freeTalk": {"openingEs": "Buenas tardes. ¿Quiere cambiar o devolver algo?", "openingKo": "안녕하세요. 교환이나 환불하실 게 있으세요?"}
  },
  {
    "id": "p030",
    "added": "2026-12-28",
    "icon": "🎂",
    "title": "생일 파티",
    "theme": "친구",
    "goalKo": "친구 생일을 축하하고 이야기 나누기",
    "patterns": [
      {"ko": "생일 축하해!", "a1": "¡Feliz cumpleaños!", "a2": "¡Muchas felicidades por tu cumpleaños!", "b1": "¡Felicidades! ¡Que cumplas muchos más!", "alts": ["Felicidades", "Muchas felicidades"], "tip": "Que cumplas muchos más = 앞으로도 오래오래 (생일 인사)", "partnerEs": "¡Hola! ¡Pasa, la fiesta ya ha empezado!", "partnerKo": "안녕! 들어와, 파티 벌써 시작했어!"},
      {"ko": "몇 살 되는 거야?", "a1": "¿Cuántos años cumples?", "a2": "¿Cuántos años cumples hoy?", "b1": "Oye, ¿y cuántos años cumples este año?", "alts": ["¿Cuántos cumples?"], "tip": "cumplir años = 생일을 맞다, 나이를 먹다", "partnerEs": "Hoy es un día muy especial para mí.", "partnerKo": "오늘은 나한테 아주 특별한 날이야."},
      {"ko": "나이보다 어려 보여!", "a1": "¡Pareces más joven!", "a2": "¡Pareces más joven de lo que eres!", "b1": "¡Pues nadie diría que tienes esa edad!", "alts": ["Pareces muy joven"], "tip": "nadie diría que ... = 아무도 ~라고 생각 못 할 거야", "partnerEs": "¡Uf, ya tengo un año más!", "partnerKo": "아, 벌써 한 살 더 먹었네!"},
      {"ko": "촛불 끄고 소원 빌어!", "a1": "¡Sopla y pide un deseo!", "a2": "¡Sopla las velas y pide un deseo!", "b1": "¡Venga, sopla las velas y no olvides pedir un deseo!", "alts": ["Pide un deseo", "Sopla las velas"], "tip": "soplar = 불다, pedir un deseo = 소원을 빌다", "partnerEs": "¡Mira, ya traen la tarta!", "partnerKo": "봐, 케이크 나온다!"}
    ],
    "vocab": [{"es": "cumpleaños", "ko": "생일"}, {"es": "regalo", "ko": "선물"}, {"es": "tarta", "ko": "케이크"}, {"es": "vela", "ko": "초"}],
    "freeTalk": {"openingEs": "¡Has venido! ¡Qué ilusión! ¿Quieres un trozo de tarta?", "openingKo": "와 줬구나! 정말 기쁘다! 케이크 한 조각 먹을래?"}
  }
];
