/* HablaLab 스페인어 회화 데이터
   - 8개 상황 × 각 8턴 (카페·식당·호텔·길 묻기·시장·택시·약국·새 친구)
   - 유용한 표현 풀 (루틴 시 8개 선별: 따라 말하기 → 한국어 뜻 보고 외워 말하기)
   - AI 자유 대화 주제 및 오프라인 폴백 응답 */

window.HABLA_DATA = {
  expressions: [
    {
      id: "expr-1",
      es: "¿Me puede ayudar, por favor?",
      ko: "좀 도와주실 수 있나요?",
      usage: "가게·길·호텔 어디서나 가장 먼저 꺼내기 좋은 정중한 부탁 표현",
      alts: ["Me puede ayudar por favor", "Puede ayudarme por favor", "¿Puedes ayudarme, por favor?"]
    },
    {
      id: "expr-2",
      es: "Quisiera pedir un café con leche.",
      ko: "카페라떼 한 잔 주문하고 싶어요.",
      usage: "Quiero보다 훨씬 부드럽고 예의 바른 주문 패턴 (Quisiera + 동사/명사)",
      alts: ["Me gustaría pedir un café con leche", "Quiero un café con leche", "Quisiera un café con leche"]
    },
    {
      id: "expr-3",
      es: "¿Cuánto cuesta esto?",
      ko: "이거 얼마예요?",
      usage: "시장·상점에서 물건을 가리키며 가격을 물을 때 바로 쓰는 핵심 문장",
      alts: ["Cuanto cuesta esto", "¿Cuánto vale esto?", "¿Cuánto es esto?"]
    },
    {
      id: "expr-4",
      es: "¿Puede hablar un poco más despacio?",
      ko: "조금만 더 천천히 말씀해 주실 수 있나요?",
      usage: "상대방 스페인어가 빠를 때 당황하지 않고 속도를 조절하는 필수 표현",
      alts: ["Puede hablar más despacio", "Puedes hablar un poco más despacio", "Más despacio por favor"]
    },
    {
      id: "expr-5",
      es: "No entiendo bien, ¿puede repetirlo?",
      ko: "잘 이해하지 못했어요, 다시 말씀해 주실래요?",
      usage: "못 알아들었을 때 자연스럽게 되묻는 표현",
      alts: ["No entiendo, ¿puede repetirlo?", "No entiendo bien, puede repetir", "¿Puede repetir, por favor?"]
    },
    {
      id: "expr-6",
      es: "La cuenta, por favor.",
      ko: "계산서 부탁드립니다.",
      usage: "식당·카페에서 계산을 요청할 때 가장 짧고 자연스러운 표현",
      alts: ["¿Me trae la cuenta, por favor?", "Quiero pagar, por favor"]
    },
    {
      id: "expr-7",
      es: "¿Dónde está la estación de metro?",
      ko: "지하철역이 어디에 있나요?",
      usage: "장소 위치를 물을 때 쓰는 기본 패턴 (¿Dónde está + 장소?)",
      alts: ["Donde esta la estacion de metro", "¿Dónde queda la estación de metro?"]
    },
    {
      id: "expr-8",
      es: "¿Puedo pagar con tarjeta?",
      ko: "카드로 결제할 수 있나요?",
      usage: "카페·택시·시장 등에서 카드 결제 가능 여부를 묻는 실전 문장",
      alts: ["¿Aceptan tarjeta?", "¿Se puede pagar con tarjeta?", "Puedo pagar con tarjeta"]
    },
    {
      id: "expr-9",
      es: "Estoy buscando un buen restaurante por aquí.",
      ko: "이 근처에 좋은 식당을 찾고 있어요.",
      usage: "Estoy buscando ~ = '~을 찾고 있어요'. 현지인에게 추천을 구할 때 유용해요",
      alts: ["Busco un buen restaurante por aquí", "Estoy buscando un restaurante cerca"]
    },
    {
      id: "expr-10",
      es: "¿Qué me recomienda?",
      ko: "어떤 걸 추천해 주시겠어요?",
      usage: "식당·카페·가게에서 선택이 어려울 때 쓰는 만능 질문",
      alts: ["¿Qué recomienda?", "¿Qué me recomiendas?"]
    },
    {
      id: "expr-11",
      es: "Para llevar, por favor.",
      ko: "포장해 주세요.",
      usage: "카페나 베이커리에서 테이크아웃할 때 꼭 쓰는 표현 (반대: para tomar aquí)",
      alts: ["Es para llevar, por favor", "Lo quiero para llevar"]
    },
    {
      id: "expr-12",
      es: "Muchas gracias por su ayuda.",
      ko: "도와주셔서 정말 감사합니다.",
      usage: "단순한 Gracias보다 한 단계 더 따뜻한 감사 인사",
      alts: ["Muchas gracias por tu ayuda", "Gracias por su ayuda"]
    },
    {
      id: "expr-13",
      es: "¿A qué hora abre mañana?",
      ko: "내일 몇 시에 문을 여나요?",
      usage: "가게·박물관·식당 영업시간을 물을 때 쓰는 핵심 질문",
      alts: ["¿A qué hora abren mañana?", "¿Cuándo abre mañana?"]
    },
    {
      id: "expr-14",
      es: "Solo estoy mirando, gracias.",
      ko: "그냥 구경만 하는 거예요, 감사합니다.",
      usage: "상점에서 직원이 다가왔을 때 부담 없이 거절하는 필수 표현",
      alts: ["Solo miro, gracias", "Estoy mirando solamente, gracias"]
    },
    {
      id: "expr-15",
      es: "¿Tiene esto en otra talla?",
      ko: "이거 다른 사이즈도 있나요?",
      usage: "옷·신발 쇼핑 시 사이즈를 물을 때 바로 쓰는 문장",
      alts: ["¿Tienen esto en otra talla?", "¿Hay otra talla de esto?"]
    },
    {
      id: "expr-16",
      es: "¿Me lo puedo probar?",
      ko: "이거 입어 봐도 될까요?",
      usage: "탈의실에서 시착해 보고 싶을 때 쓰는 표현 (probarse = 입어보다)",
      alts: ["¿Puedo probármelo?", "¿Dónde está el probador?"]
    },
    {
      id: "expr-17",
      es: "Creo que me he perdido.",
      ko: "저 길을 잃은 것 같아요.",
      usage: "여행 중 길을 잃었을 때 현지인에게 도움을 청하기 전 꺼내는 한마디",
      alts: ["Creo que estoy perdido", "Creo que estoy perdida", "Me perdí"]
    },
    {
      id: "expr-18",
      es: "¿Está muy lejos de aquí?",
      ko: "여기서 많이 먼가요?",
      usage: "목적지까지 걸어갈 만한 거리인지 확인할 때 쓰는 질문",
      alts: ["¿Queda muy lejos de aquí?", "¿Está lejos?"]
    },
    {
      id: "expr-19",
      es: "¿Puedo sentarme aquí?",
      ko: "여기 앉아도 될까요?",
      usage: "카페·기차·공원에서 빈자리를 확인할 때 쓰는 정중한 표현",
      alts: ["¿Me puedo sentar aquí?", "¿Está libre este asiento?"]
    },
    {
      id: "expr-20",
      es: "Disculpe, creo que hay un error en la cuenta.",
      ko: "실례합니다, 계산서에 오류가 있는 것 같아요.",
      usage: "영수증 금액이 다를 때 예의 바르게 정정을 요청하는 표현",
      alts: ["Perdón, hay un error en la cuenta", "Creo que la cuenta está mal"]
    },
    {
      id: "expr-21",
      es: "¿Me puede sacar una foto, por favor?",
      ko: "사진 한 장 찍어 주실 수 있나요?",
      usage: "여행지에서 다른 사람에게 사진 촬영을 부탁할 때 가장 자연스러운 말",
      alts: ["¿Nos puede tomar una foto, por favor?", "¿Me haces una foto, por favor?"]
    },
    {
      id: "expr-22",
      es: "No me importa, como tú prefieras.",
      ko: "난 상관없어, 네가 원하는 대로 해.",
      usage: "친구와 메뉴나 일정을 고를 때 상대에게 맞춰 주는 원어민 구어체",
      alts: ["Me da igual, como prefieras", "No me importa, lo que tú quieras"]
    },
    {
      id: "expr-23",
      es: "¿Qué tal si vamos a tomar algo?",
      ko: "우리 뭐 좀 마시러 가는 거 어때?",
      usage: "¿Qué tal si + 동사? = '~하는 거 어때?' 가볍게 제안할 때 만능 패턴",
      alts: ["¿Y si vamos a tomar algo?", "¿Te apetece tomar algo?"]
    },
    {
      id: "expr-24",
      es: "Lo siento, llegué un poco tarde.",
      ko: "미안해요, 제가 조금 늦었어요.",
      usage: "약속에 살짝 늦었을 때 바로 꺼내는 사과 표현",
      alts: ["Perdón por llegar tarde", "Disculpa, llegué tarde"]
    },
    {
      id: "expr-25",
      es: "¿Cómo se dice esto en español?",
      ko: "이걸 스페인어로 어떻게 말하나요?",
      usage: "대화 중 모르는 단어가 막혔을 때 원어민에게 바로 물어보는 생존 문장",
      alts: ["¿Cómo se llama esto en español?", "¿Qué significa esto?"]
    },
    {
      id: "expr-26",
      es: "Necesito cargar mi teléfono.",
      ko: "제 휴대폰을 충전해야 해요.",
      usage: "카페나 공항에서 콘센트/충전기를 찾을 때 쓰는 실전 표현",
      alts: ["Necesito cargar el móvil", "¿Hay un enchufe por aquí?"]
    },
    {
      id: "expr-27",
      es: "¿Tiene cambio de veinte euros?",
      ko: "20유로 잔돈 있으세요?",
      usage: "현금 결제 시 큰 지폐를 낼 때 잔돈 여부를 묻는 표현",
      alts: ["¿Tiene cambio para veinte euros?", "¿Puede cambiarme veinte euros?"]
    },
    {
      id: "expr-28",
      es: "Me encantaría volver algún día.",
      ko: "언젠가 꼭 다시 오고 싶어요.",
      usage: "여행지나 좋은 식당을 떠나며 여운을 남기는 세련된 표현",
      alts: ["Quiero volver algún día", "Ojalá pueda volver algún día"]
    },
    {
      id: "expr-29",
      es: "Hace muy buen tiempo hoy, ¿verdad?",
      ko: "오늘 날씨가 정말 좋네요, 그렇죠?",
      usage: "어색함을 깨는 가장 자연스러운 스페인어 스몰토크 시작 문장",
      alts: ["Qué buen tiempo hace hoy", "Hoy hace un día precioso, ¿verdad?"]
    },
    {
      id: "expr-30",
      es: "Voy a pensarlo un momento.",
      ko: "잠시만 생각해 볼게요.",
      usage: "결정을 바로 내리기 어려울 때 여유를 버는 자연스러운 한마디",
      alts: ["Déjame pensarlo un momento", "Lo voy a pensar un poco"]
    },
    {
      id: "expr-31",
      es: "¿A qué hora sale el próximo tren?",
      ko: "다음 기차는 몇 시에 출발하나요?",
      usage: "기차역·버스터미널에서 다음 편 출발 시각을 묻는 필수 질문",
      alts: ["¿Cuándo sale el próximo tren?", "¿A qué hora pasa el próximo tren?"]
    },
    {
      id: "expr-32",
      es: "Todo salió mejor de lo que esperaba.",
      ko: "기대했던 것보다 모든 게 더 잘 풀렸어요.",
      usage: "하루를 돌아보거나 여행 소감을 말할 때 쓰는 고급스러운 일상 회화",
      alts: ["Todo fue mejor de lo que esperaba", "Salió mucho mejor de lo esperado"]
    }
  ],

  scenarios: [
    {
      id: "cafe",
      icon: "☕",
      title: "카페",
      subtitle: "주문 · 커스텀 · 포장 · 결제",
      role: "바리스타",
      turns: [
        {
          mode: "speak",
          partnerEs: "¡Hola! Buenos días. ¿Qué le pongo hoy?",
          partnerKo: "안녕하세요! 좋은 아침이에요. 오늘 무엇을 드릴까요?",
          promptKo: "안녕하세요, 카페라떼 한 잔 주세요.",
          answerEs: "Hola, un café con leche, por favor.",
          alts: ["Hola, quisiera un café con leche, por favor", "Buenos días, un café con leche, por favor", "Hola, quiero un café con leche"],
          hint: "un café con leche, por favor"
        },
        {
          mode: "tiles",
          partnerEs: "¿Lo quiere caliente o con hielo?",
          partnerKo: "따뜻하게 드릴까요, 아이스로 드릴까요?",
          promptKo: "아이스로 주세요, 그리고 설탕은 빼 주세요.",
          answerEs: "Con hielo y sin azúcar, por favor.",
          alts: ["Lo quiero con hielo y sin azúcar", "Con hielo, sin azúcar, por favor"],
          distractors: ["caliente", "mucha", "leche"],
          hint: "con hielo (아이스로) + sin azúcar (설탕 없이)"
        },
        {
          mode: "fill",
          partnerEs: "¿Prefiere leche normal o leche de avena?",
          partnerKo: "일반 우유로 하시겠어요, 귀리 우유로 하시겠어요?",
          promptKo: "귀리 우유가 있으면 그걸로 주세요.",
          answerEs: "Con leche de avena, si tienen.",
          alts: ["Leche de avena, por favor", "Prefiero leche de avena"],
          blankTemplate: "Con leche de ____, si tienen.",
          blankAnswer: "avena",
          hint: "귀리 = avena"
        },
        {
          mode: "speak",
          partnerEs: "Perfecto. ¿Quiere algo de comer? Tenemos croissants recién hechos.",
          partnerKo: "좋아요. 드실 것도 필요하세요? 갓 구운 크루아상이 있어요.",
          promptKo: "네, 크루아상 하나도 같이 주세요.",
          answerEs: "Sí, también quiero un croissant.",
          alts: ["Sí, un croissant también, por favor", "Sí, dame un croissant también", "Sí, quisiera un croissant"],
          hint: "también = ~도 역시"
        },
        {
          mode: "tiles",
          partnerEs: "¿Es para tomar aquí o para llevar?",
          partnerKo: "여기서 드시나요, 포장해 가시나요?",
          promptKo: "여기서 마실게요. 자리가 있나요?",
          answerEs: "Para tomar aquí. ¿Hay alguna mesa libre?",
          alts: ["Para tomar aquí, ¿hay mesa libre?", "Aquí, por favor. ¿Hay una mesa libre?"],
          distractors: ["llevar", "cerrado", "cuenta"],
          hint: "para tomar aquí (매장 이용) / mesa libre (빈 자리)"
        },
        {
          mode: "type",
          partnerEs: "Sí, hay una mesa libre junto a la ventana. ¿Cuál es la clave del wifi? Por si la necesita.",
          partnerKo: "네, 창가 쪽에 빈 자리가 있어요. 혹시 필요하시면 와이파이 비밀번호 알려드릴게요.",
          promptKo: "와이파이 비밀번호가 어떻게 되나요?",
          answerEs: "¿Cuál es la contraseña del wifi?",
          alts: ["¿Cuál es la clave del wifi?", "¿Me puede dar la contraseña del wifi?"],
          hint: "비밀번호 = contraseña 또는 clave"
        },
        {
          mode: "speak",
          partnerEs: "Son cinco euros con cincuenta en total.",
          partnerKo: "총 5유로 50센트입니다.",
          promptKo: "카드로 결제할 수 있나요?",
          answerEs: "¿Puedo pagar con tarjeta?",
          alts: ["¿Se puede pagar con tarjeta?", "¿Aceptan tarjeta?"],
          hint: "pagar con tarjeta = 카드로 결제하다"
        },
        {
          mode: "speak",
          partnerEs: "Claro, pase la tarjeta por aquí. ¡Que disfrute!",
          partnerKo: "물론이죠, 여기 카드 대 주세요. 맛있게 드세요!",
          promptKo: "정말 감사합니다, 좋은 하루 보내세요!",
          answerEs: "Muchas gracias, ¡que tenga un buen día!",
          alts: ["Muchas gracias, buen día", "Gracias, igualmente, que tenga un buen día"],
          hint: "que tenga un buen día = 좋은 하루 보내세요"
        }
      ]
    },
    {
      id: "restaurant",
      icon: "🍽️",
      title: "식당",
      subtitle: "예약 · 추천 메뉴 · 알레르기 · 계산",
      role: "웨이터",
      turns: [
        {
          mode: "speak",
          partnerEs: "¡Buenas noches! Bienvenido. ¿Tiene reserva?",
          partnerKo: "안녕하세요! 환영합니다. 예약하셨나요?",
          promptKo: "아니요, 예약 안 했어요. 두 명 자리 있나요?",
          answerEs: "No, no tengo reserva. ¿Hay mesa para dos?",
          alts: ["No tengo reserva, ¿tienen una mesa para dos?", "No, ¿hay una mesa para dos personas?"],
          hint: "mesa para dos = 2인 테이블"
        },
        {
          mode: "tiles",
          partnerEs: "Sí, por aquí por favor. Aquí tiene la carta.",
          partnerKo: "네, 이쪽으로 오세요. 여기 메뉴판입니다.",
          promptKo: "감사합니다. 오늘의 추천 메뉴는 뭔가요?",
          answerEs: "Gracias. ¿Cuál es el plato del día?",
          alts: ["Gracias, ¿qué me recomienda hoy?", "Gracias, ¿cuál es la especialidad de la casa?"],
          distractors: ["cuenta", "cama", "billete"],
          hint: "plato del día = 오늘의 메뉴"
        },
        {
          mode: "speak",
          partnerEs: "Hoy tenemos paella de mariscos muy fresca y gazpacho.",
          partnerKo: "오늘은 아주 신선한 해산물 파에야와 가스파초가 있어요.",
          promptKo: "좋네요! 해산물 파에야 하나랑 물 한 병 주세요.",
          answerEs: "¡Qué bien! Queremos una paella de mariscos y una botella de agua.",
          alts: ["Una paella de mariscos y una botella de agua, por favor", "Quisiera una paella de mariscos y agua"],
          hint: "una botella de agua = 물 한 병"
        },
        {
          mode: "fill",
          partnerEs: "¿El agua la quieren con gas o sin gas?",
          partnerKo: "물은 탄산수로 드릴까요, 일반 생수로 드릴까요?",
          promptKo: "탄산 없는 물로 주세요.",
          answerEs: "Sin gas, por favor.",
          alts: ["Agua sin gas, por favor", "Sin gas"],
          blankTemplate: "____ gas, por favor.",
          blankAnswer: "Sin",
          hint: "탄산 없음 = sin gas"
        },
        {
          mode: "type",
          partnerEs: "¿Tienen alguna alergia alimentaria?",
          partnerKo: "혹시 음식 알레르기가 있으신가요?",
          promptKo: "저는 땅콩 알레르기가 있어요.",
          answerEs: "Soy alérgico a los cacahuetes.",
          alts: ["Soy alérgica a los cacahuetes", "Tengo alergia a los cacahuetes", "Tengo alergia al maní"],
          hint: "alérgico/a a ~ 또는 tengo alergia a ~"
        },
        {
          mode: "speak",
          partnerEs: "Entendido, lo anoto para la cocina. ¿Todo está bien con la comida?",
          partnerKo: "알겠습니다, 주방에 전달할게요. 음식은 다 괜찮으신가요?",
          promptKo: "네, 정말 맛있어요!",
          answerEs: "Sí, está delicioso.",
          alts: ["Sí, está muy rico", "Sí, todo está delicioso", "Está buenísimo"],
          hint: "está delicioso / está muy rico"
        },
        {
          mode: "tiles",
          partnerEs: "¿Desean postre o café?",
          partnerKo: "디저트나 커피 드시겠어요?",
          promptKo: "괜찮아요, 계산서 부탁드립니다.",
          answerEs: "No, gracias. La cuenta, por favor.",
          alts: ["No gracias, ¿me trae la cuenta, por favor?"],
          distractors: ["menú", "reserva", "calle"],
          hint: "La cuenta, por favor."
        },
        {
          mode: "speak",
          partnerEs: "Aquí tiene la cuenta. ¿Quieren pagar juntos o por separado?",
          partnerKo: "여기 계산서입니다. 한 번에 결제하시겠어요, 따로 하시겠어요?",
          promptKo: "한 번에 카드로 계산할게요.",
          answerEs: "Pagamos juntos con tarjeta.",
          alts: ["Juntos con tarjeta, por favor", "Todo junto con tarjeta"],
          hint: "juntos = 함께 / por separado = 따로"
        }
      ]
    },
    {
      id: "hotel",
      icon: "🏨",
      title: "호텔",
      subtitle: "체크인 · 조식 · 편의시설 · 체크아웃",
      role: "프런트 직원",
      turns: [
        {
          mode: "speak",
          partnerEs: "Buenas tardes, bienvenido al hotel. ¿En qué puedo ayudarle?",
          partnerKo: "안녕하세요, 호텔에 오신 것을 환영합니다. 무엇을 도와드릴까요?",
          promptKo: "안녕하세요, 체크인하려고요. 예약했습니다.",
          answerEs: "Hola, quiero hacer el check-in. Tengo una reserva.",
          alts: ["Buenas tardes, tengo una reserva", "Quiero registrarme, tengo una reserva"],
          hint: "hacer el check-in / Tengo una reserva"
        },
        {
          mode: "tiles",
          partnerEs: "¿Me puede mostrar su pasaporte, por favor?",
          partnerKo: "여권을 좀 보여 주시겠어요?",
          promptKo: "네, 여기 제 여권 있습니다.",
          answerEs: "Sí, aquí tiene mi pasaporte.",
          alts: ["Claro, aquí está mi pasaporte", "Aquí tiene mi pasaporte"],
          distractors: ["maleta", "llave", "factura"],
          hint: "aquí tiene ~ = 여기 ~ 있습니다"
        },
        {
          mode: "fill",
          partnerEs: "Su habitación está en el cuarto piso, número 405.",
          partnerKo: "객실은 4층 405호입니다.",
          promptKo: "엘리베이터는 어디에 있나요?",
          answerEs: "¿Dónde está el ascensor?",
          alts: ["¿Dónde queda el ascensor?", "¿Dónde está el elevador?"],
          blankTemplate: "¿Dónde está el ____?",
          blankAnswer: "ascensor",
          hint: "스페인 스페인어 엘리베이터 = ascensor"
        },
        {
          mode: "speak",
          partnerEs: "El ascensor está al fondo a la derecha. El desayuno está incluido.",
          partnerKo: "엘리베이터는 끝쪽 오른쪽에 있어요. 조식이 포함되어 있습니다.",
          promptKo: "조식은 몇 시부터 몇 시까지인가요?",
          answerEs: "¿A qué hora es el desayuno?",
          alts: ["¿De qué hora a qué hora es el desayuno?", "¿Cuándo sirven el desayuno?"],
          hint: "¿A qué hora es ~? = ~는 몇 시인가요?"
        },
        {
          mode: "type",
          partnerEs: "De siete a diez de la mañana en el segundo piso.",
          partnerKo: "아침 7시부터 10시까지 2층에서 드실 수 있어요.",
          promptKo: "혹시 수건 하나 더 받을 수 있을까요?",
          answerEs: "¿Podría tener una toalla más, por favor?",
          alts: ["¿Me puede dar una toalla más?", "Necesito una toalla más, por favor"],
          hint: "수건 = toalla"
        },
        {
          mode: "speak",
          partnerEs: "Por supuesto, se la subimos enseguida.",
          partnerKo: "물론이죠, 바로 올려 보내 드리겠습니다.",
          promptKo: "내일 체크아웃 후에 짐을 맡길 수 있나요?",
          answerEs: "¿Puedo dejar mi equipaje mañana después del check-out?",
          alts: ["¿Puedo guardar las maletas mañana?", "¿Pueden guardar mi equipaje después del check-out?"],
          hint: "dejar el equipaje / guardar las maletas"
        },
        {
          mode: "tiles",
          partnerEs: "Sí, sin problema, tenemos consigna gratuita en recepción.",
          partnerKo: "네 문제없어요, 리셉션에 무료 짐 보관소가 있어요.",
          promptKo: "조금 늦게 체크아웃해도 될까요?",
          answerEs: "¿Es posible hacer el check-out más tarde?",
          alts: ["¿Puedo salir un poco más tarde?", "¿Puedo hacer check-out tarde?"],
          distractors: ["temprano", "desayuno", "pasaporte"],
          hint: "más tarde = 더 늦게"
        },
        {
          mode: "speak",
          partnerEs: "Sí, hasta la una de la tarde sin costo adicional.",
          partnerKo: "네, 추가 비용 없이 오후 1시까지 가능하세요.",
          promptKo: "와, 정말 감사합니다! 큰 도움이 됐어요.",
          answerEs: "¡Muchas gracias! Me ayuda muchísimo.",
          alts: ["Muchas gracias, qué amable", "Muchas gracias por su ayuda"],
          hint: "Me ayuda muchísimo = 큰 도움이 됩니다"
        }
      ]
    },
    {
      id: "directions",
      icon: "🗺️",
      title: "길 묻기",
      subtitle: "지하철 · 도보 거리 · 방향 · 환승",
      role: "현지인",
      turns: [
        {
          mode: "speak",
          partnerEs: "Hola, ¿necesitas ayuda?",
          partnerKo: "안녕하세요, 도움이 필요하세요?",
          promptKo: "실례합니다, 중앙 광장에 어떻게 가나요?",
          answerEs: "Perdón, ¿cómo llego a la Plaza Mayor?",
          alts: ["Disculpe, ¿cómo puedo llegar a la Plaza Mayor?", "Perdona, ¿dónde está la Plaza Mayor?"],
          hint: "¿Cómo llego a ~? = ~에 어떻게 가나요?"
        },
        {
          mode: "tiles",
          partnerEs: "Sigue todo recto por esta calle dos cuadras y gira a la izquierda.",
          partnerKo: "이 길로 두 블록 쭉 직진하다가 왼쪽으로 도세요.",
          promptKo: "걸어서 얼마나 걸리나요?",
          answerEs: "¿Cuánto se tarda caminando?",
          alts: ["¿Cuánto tiempo se tarda a pie?", "¿Está lejos caminando?"],
          distractors: ["cuesta", "cierra", "llueve"],
          hint: "¿Cuánto se tarda ~? = ~하는 데 얼마나 걸리나요?"
        },
        {
          mode: "fill",
          partnerEs: "Unos diez minutos a pie, es muy fácil llegar.",
          partnerKo: "걸어서 10분 정도예요, 찾기 아주 쉬워요.",
          promptKo: "근처에 지하철역이 있나요?",
          answerEs: "¿Hay una estación de metro cerca?",
          alts: ["¿Dónde está la estación de metro más cercana?", "¿Hay un metro por aquí?"],
          blankTemplate: "¿Hay una estación de ____ cerca?",
          blankAnswer: "metro",
          hint: "지하철 = metro"
        },
        {
          mode: "speak",
          partnerEs: "Sí, la estación Sol está justo en la esquina.",
          partnerKo: "네, 솔 역이 바로 모퉁이에 있어요.",
          promptKo: "박물관에 가려면 몇 호선을 타야 하나요?",
          answerEs: "¿Qué línea debo tomar para ir al museo?",
          alts: ["¿Qué línea tomo para el museo?", "¿Cuál línea va al museo?"],
          hint: "¿Qué línea debo tomar? = 몇 호선을 타야 하나요?"
        },
        {
          mode: "type",
          partnerEs: "Toma la línea dos dirección Cuatro Caminos y bájate en tres paradas.",
          partnerKo: "콰트로 카미노스 방면 2호선을 타고 세 정거장 뒤에 내리세요.",
          promptKo: "중간에 갈아타야 하나요?",
          answerEs: "¿Tengo que hacer transbordo?",
          alts: ["¿Hay que cambiar de línea?", "¿Debo hacer transbordo?"],
          hint: "환승하다 = hacer transbordo"
        },
        {
          mode: "speak",
          partnerEs: "No, va directo, no hace falta cambiar.",
          partnerKo: "아니요, 직통이라 갈아탈 필요 없어요.",
          promptKo: "죄송한데 조금만 더 천천히 말씀해 주실 수 있나요?",
          answerEs: "Perdón, ¿puede hablar un poco más despacio?",
          alts: ["Disculpa, ¿puedes hablar más despacio?"],
          hint: "más despacio = 더 천천히"
        },
        {
          mode: "tiles",
          partnerEs: "Claro: línea dos, tres paradas y llegas directo.",
          partnerKo: "물론이죠: 2호선, 세 정거장 가면 바로 도착해요.",
          promptKo: "아, 이제 완전히 이해했어요!",
          answerEs: "Ah, ahora entiendo perfectamente.",
          alts: ["Ahora lo entiendo todo", "Sí, ya entiendo perfectamente"],
          distractors: ["nunca", "perdido", "tarde"],
          hint: "ahora entiendo = 이제 이해했어요"
        },
        {
          mode: "speak",
          partnerEs: "¡De nada! Que disfrutes el paseo.",
          partnerKo: "천만에요! 즐거운 산책 되세요.",
          promptKo: "친절하게 알려주셔서 정말 감사해요!",
          answerEs: "Muchas gracias, es usted muy amable.",
          alts: ["Muchas gracias, eres muy amable", "Muchas gracias por su ayuda"],
          hint: "muy amable = 정말 친절하시네요"
        }
      ]
    },
    {
      id: "market",
      icon: "🛍️",
      title: "시장",
      subtitle: "가격 · 시식 · 무게 주문 · 흥정",
      role: "시장 상인",
      turns: [
        {
          mode: "speak",
          partnerEs: "¡Hola! Mira qué naranjas tan dulces tenemos hoy.",
          partnerKo: "안녕하세요! 오늘 오렌지가 얼마나 달콤한지 보세요.",
          promptKo: "안녕하세요! 이 오렌지 1킬로에 얼마예요?",
          answerEs: "¡Hola! ¿Cuánto cuesta un kilo de estas naranjas?",
          alts: ["Hola, ¿a cuánto está el kilo de naranjas?", "¿Cuánto cuestan estas naranjas?"],
          hint: "un kilo de ~ = ~ 1킬로"
        },
        {
          mode: "tiles",
          partnerEs: "Están a tres euros el kilo, recién traídas de Valencia.",
          partnerKo: "발렌시아에서 갓 온 거라 킬로당 3유로예요.",
          promptKo: "하나 맛봐도 될까요?",
          answerEs: "¿Puedo probar una?",
          alts: ["¿Se puede probar?", "¿Puedo probar un poco?"],
          distractors: ["pagar", "volver", "llamar"],
          hint: "probar = 맛보다, 시식하다"
        },
        {
          mode: "speak",
          partnerEs: "¡Claro, prueba! ¿Qué te parece?",
          partnerKo: "물론이죠, 드셔 보세요! 어때요?",
          promptKo: "와, 정말 달아요! 반 킬로만 주세요.",
          answerEs: "¡Qué rica! Deme medio kilo, por favor.",
          alts: ["Está muy dulce, quiero medio kilo", "Medio kilo, por favor"],
          hint: "medio kilo = 반 킬로(500g)"
        },
        {
          mode: "fill",
          partnerEs: "¿Quiere algo más? También tengo jamón y queso.",
          partnerKo: "더 필요하신 거 있으세요? 하몽이랑 치즈도 있어요.",
          promptKo: "이 치즈 200그램도 같이 주세요.",
          answerEs: "También quiero doscientos gramos de este queso.",
          alts: ["Deme doscientos gramos de queso también", "Doscientos gramos de este queso, por favor"],
          blankTemplate: "También quiero doscientos ____ de este queso.",
          blankAnswer: "gramos",
          hint: "그램 = gramos"
        },
        {
          mode: "type",
          partnerEs: "Muy bien, ¿se lo corto en lonchas finas?",
          partnerKo: "좋아요, 얇게 썰어 드릴까요?",
          promptKo: "네, 얇게 썰어 주세요.",
          answerEs: "Sí, en lonchas finas, por favor.",
          alts: ["Sí, córtelo fino, por favor", "Sí, muy fino, por favor"],
          hint: "en lonchas finas = 얇은 슬라이스로"
        },
        {
          mode: "speak",
          partnerEs: "Aquí tiene todo. Si lleva dos bolsas le hago un descuento.",
          partnerKo: "여기 다 있습니다. 두 봉지 사시면 할인해 드릴게요.",
          promptKo: "얼마나 할인해 주시나요?",
          answerEs: "¿Cuánto descuento me hace?",
          alts: ["¿Qué precio me deja?", "¿Cuánto sería con el descuento?"],
          hint: "hacer un descuento = 할인해 주다"
        },
        {
          mode: "tiles",
          partnerEs: "Se lo dejo todo en ocho euros.",
          partnerKo: "전부 8유로에 드릴게요.",
          promptKo: "좋아요! 현금으로 드릴게요.",
          answerEs: "¡Perfecto! Le pago en efectivo.",
          alts: ["Vale, pago en efectivo", "Está bien, tengo efectivo"],
          distractors: ["tarjeta", "cambio", "correo"],
          hint: "en efectivo = 현금으로"
        },
        {
          mode: "speak",
          partnerEs: "Aquí tiene su cambio y una bolsa. ¡Hasta luego!",
          partnerKo: "여기 거스름돈이랑 봉투입니다. 또 오세요!",
          promptKo: "감사합니다! 많이 파세요!",
          answerEs: "¡Muchas gracias! ¡Que tenga buenas ventas!",
          alts: ["Muchas gracias, ¡hasta luego!", "Gracias, ¡adiós!"],
          hint: "Hasta luego = 또 봬요"
        }
      ]
    },
    {
      id: "taxi",
      icon: "🚕",
      title: "택시",
      subtitle: "목적지 · 소요 시간 · 경로 · 영수증",
      role: "택시 기사",
      turns: [
        {
          mode: "speak",
          partnerEs: "Buenas, ¿a dónde vamos?",
          partnerKo: "안녕하세요, 어디로 모실까요?",
          promptKo: "안녕하세요, 공항으로 가 주세요.",
          answerEs: "Hola, al aeropuerto, por favor.",
          alts: ["Lléveme al aeropuerto, por favor", "Voy al aeropuerto, por favor"],
          hint: "al aeropuerto, por favor"
        },
        {
          mode: "tiles",
          partnerEs: "¿A qué terminal va?",
          partnerKo: "어느 터미널로 가시나요?",
          promptKo: "4번 터미널로 가 주세요.",
          answerEs: "A la terminal cuatro, por favor.",
          alts: ["Terminal cuatro, por favor", "Voy a la terminal cuatro"],
          distractors: ["puerta", "calle", "piso"],
          hint: "la terminal cuatro"
        },
        {
          mode: "speak",
          partnerEs: "Perfecto. Hay un poco de tráfico hoy.",
          partnerKo: "알겠습니다. 오늘은 차가 좀 막히네요.",
          promptKo: "공항까지 얼마나 걸릴까요?",
          answerEs: "¿Cuánto tiempo tardaremos en llegar?",
          alts: ["¿Cuánto tardamos en llegar al aeropuerto?", "¿Cuánto falta para llegar?"],
          hint: "tardar en llegar = 도착하는 데 걸리다"
        },
        {
          mode: "fill",
          partnerEs: "Unos veinticinco minutos si vamos por la autopista.",
          partnerKo: "고속도로로 가면 25분 정도 걸려요.",
          promptKo: "괜찮아요, 제 비행기는 3시간 뒤예요.",
          answerEs: "Está bien, mi vuelo sale en tres horas.",
          alts: ["No pasa nada, mi vuelo es en tres horas", "Tranquilo, tengo tres horas"],
          blankTemplate: "Está bien, mi ____ sale en tres horas.",
          blankAnswer: "vuelo",
          hint: "비행기 편 = vuelo"
        },
        {
          mode: "type",
          partnerEs: "¿Tiene calor? Puedo poner el aire acondicionado.",
          partnerKo: "더우세요? 에어컨 켜 드릴까요?",
          promptKo: "네, 에어컨 좀 켜 주시겠어요?",
          answerEs: "Sí, ¿puede poner el aire acondicionado, por favor?",
          alts: ["Sí, ponga el aire acondicionado, por favor", "Sí, un poco de aire, por favor"],
          hint: "poner el aire acondicionado = 에어컨을 켜다"
        },
        {
          mode: "speak",
          partnerEs: "Ya estamos llegando a la terminal cuatro. ¿Lo dejo aquí?",
          partnerKo: "이제 4터미널에 다 왔습니다. 여기에 내려드릴까요?",
          promptKo: "네, 저기 입구 앞에 세워 주세요.",
          answerEs: "Sí, pare aquí delante de la entrada, por favor.",
          alts: ["Sí, aquí en la entrada está bien", "Puede parar aquí, por favor"],
          hint: "pare aquí = 여기 세워 주세요"
        },
        {
          mode: "tiles",
          partnerEs: "Son treinta euros tarifa fija al aeropuerto.",
          partnerKo: "공항 정액 요금으로 30유로입니다.",
          promptKo: "영수증 하나 주실 수 있나요?",
          answerEs: "¿Me puede dar un recibo, por favor?",
          alts: ["¿Tiene un recibo, por favor?", "Necesito un recibo, por favor"],
          distractors: ["mapa", "menú", "maleta"],
          hint: "영수증 = recibo (또는 factura)"
        },
        {
          mode: "speak",
          partnerEs: "Aquí tiene su recibo. Le ayudo con la maleta. ¡Buen viaje!",
          partnerKo: "여기 영수증입니다. 캐리어 내려드릴게요. 즐거운 여행 되세요!",
          promptKo: "감사합니다! 안전 운전하세요!",
          answerEs: "¡Muchas gracias! ¡Buen día!",
          alts: ["Muchas gracias, igualmente", "Muchas gracias por todo"],
          hint: "Muchas gracias por todo = 여러모로 감사합니다"
        }
      ]
    },
    {
      id: "pharmacy",
      icon: "💊",
      title: "약국",
      subtitle: "증상 설명 · 약 추천 · 복용법 · 주의사항",
      role: "약사",
      turns: [
        {
          mode: "speak",
          partnerEs: "Hola, buenas tardes. ¿Qué le ocurre?",
          partnerKo: "안녕하세요. 어디가 불편하신가요?",
          promptKo: "안녕하세요, 머리가 아프고 열이 조금 있어요.",
          answerEs: "Hola, me duele la cabeza y tengo un poco de fiebre.",
          alts: ["Tengo dolor de cabeza y un poco de fiebre", "Me duele mucho la cabeza y tengo fiebre"],
          hint: "me duele la cabeza (머리가 아프다) + tengo fiebre (열이 있다)"
        },
        {
          mode: "tiles",
          partnerEs: "¿Desde cuándo tiene estos síntomas?",
          partnerKo: "이런 증상이 언제부터 있었나요?",
          promptKo: "어젯밤부터 이랬어요.",
          answerEs: "Desde anoche.",
          alts: ["Empezó anoche", "Desde ayer por la noche"],
          distractors: ["mañana", "siempre", "nunca"],
          hint: "desde anoche = 어젯밤부터"
        },
        {
          mode: "speak",
          partnerEs: "¿También tiene dolor de garganta o tos?",
          partnerKo: "목도 아프거나 기침도 하시나요?",
          promptKo: "네, 목이 조금 따갑고 기침이 나요.",
          answerEs: "Sí, me duele un poco la garganta y tengo tos.",
          alts: ["Sí, tengo dolor de garganta y tos"],
          hint: "garganta (목) / tos (기침)"
        },
        {
          mode: "fill",
          partnerEs: "Le recomiendo este paracetamol. ¿Es alérgico a algún medicamento?",
          partnerKo: "이 파라세타몰을 추천해 드려요. 약물 알레르기가 있으신가요?",
          promptKo: "아니요, 약물 알레르기는 없어요.",
          answerEs: "No, no tengo ninguna alergia.",
          alts: ["No, no soy alérgico a nada", "No tengo alergias"],
          blankTemplate: "No, no tengo ninguna ____.",
          blankAnswer: "alergia",
          hint: "ninguna alergia = 어떤 알레르기도 없다"
        },
        {
          mode: "type",
          partnerEs: "Muy bien. Aquí tiene la caja.",
          partnerKo: "좋습니다. 여기 약입니다.",
          promptKo: "이 약은 어떻게 먹어야 하나요?",
          answerEs: "¿Cómo debo tomar este medicamento?",
          alts: ["¿Cómo se toma esta medicina?", "¿Cuántas pastillas tengo que tomar?"],
          hint: "tomar este medicamento = 이 약을 복용하다"
        },
        {
          mode: "speak",
          partnerEs: "Tome una pastilla cada ocho horas después de comer.",
          partnerKo: "식후에 8시간마다 한 알씩 드세요.",
          promptKo: "이 약 먹으면 졸릴 수 있나요?",
          answerEs: "¿Este medicamento da sueño?",
          alts: ["¿Produce sueño esta medicina?", "¿Me va a dar sueño?"],
          hint: "dar sueño = 졸음을 유발하다"
        },
        {
          mode: "tiles",
          partnerEs: "No, este no da sueño, puede hacer vida normal.",
          partnerKo: "아니요, 이건 졸리지 않아서 일상생활 괜찮아요.",
          promptKo: "알겠습니다. 처방전이 필요한가요?",
          answerEs: "Entendido. ¿Necesito receta médica?",
          alts: ["Vale, ¿hace falta receta?", "¿Se necesita receta?"],
          distractors: ["pasaporte", "propina", "ticket"],
          hint: "receta médica = 처방전"
        },
        {
          mode: "speak",
          partnerEs: "No hace falta receta. Son cuatro euros. ¡Que se mejore pronto!",
          partnerKo: "처방전 필요 없어요. 4유로입니다. 얼른 나으세요!",
          promptKo: "정말 감사합니다, 덕분에 살았어요.",
          answerEs: "Muchas gracias, se lo agradezco mucho.",
          alts: ["Muchas gracias por su ayuda", "Muchas gracias, hasta luego"],
          hint: "se lo agradezco mucho = 진심으로 감사드립니다"
        }
      ]
    },
    {
      id: "newfriend",
      icon: "👋",
      title: "새 친구",
      subtitle: "인사 · 스페인어 공부 · 취미 · 연락처",
      role: "새 친구 (카를로스)",
      turns: [
        {
          mode: "speak",
          partnerEs: "¡Hola! Soy Carlos. ¿De dónde eres?",
          partnerKo: "안녕! 난 카를로스야. 어디서 왔어?",
          promptKo: "안녕 카를로스! 만나서 반가워. 나는 한국에서 왔어.",
          answerEs: "¡Hola Carlos! Mucho gusto. Soy de Corea.",
          alts: ["Hola Carlos, encantado. Soy de Corea del Sur", "Hola, mucho gusto, vengo de Corea"],
          hint: "Mucho gusto / Soy de Corea"
        },
        {
          mode: "tiles",
          partnerEs: "¡Qué genial! Hablas muy bien español. ¿Cuánto tiempo llevas estudiando?",
          partnerKo: "멋지다! 스페인어 정말 잘하네. 얼마나 공부했어?",
          promptKo: "오래 공부했는데, 아직 말하는 게 어려워.",
          answerEs: "Llevo mucho tiempo, pero todavía me cuesta hablar.",
          alts: ["Estudio hace mucho, pero hablar es difícil", "Llevo mucho tiempo estudiando, pero me cuesta hablar"],
          distractors: ["dormir", "llover", "comprar"],
          hint: "me cuesta + 동사원형 = ~하는 게 어렵다"
        },
        {
          mode: "speak",
          partnerEs: "¡Para nada, lo haces súper bien! ¿Estás aquí de vacaciones?",
          partnerKo: "전혀 아니야, 엄청 잘하는데! 여기 여행 온 거야?",
          promptKo: "응, 일주일 동안 여행 왔어. 마드리드가 정말 마음에 들어.",
          answerEs: "Sí, estoy de viaje una semana. Me encanta Madrid.",
          alts: ["Sí, vine de vacaciones una semana. Me gusta mucho Madrid"],
          hint: "estoy de viaje / Me encanta ~"
        },
        {
          mode: "fill",
          partnerEs: "¿Qué te gusta hacer en tu tiempo libre?",
          partnerKo: "여가 시간에는 주로 뭐 하는 걸 좋아해?",
          promptKo: "운동하고 맛있는 음식 먹는 걸 좋아해.",
          answerEs: "Me gusta hacer ejercicio y comer comida rica.",
          alts: ["Me gusta hacer deporte y probar comida nueva"],
          blankTemplate: "Me gusta hacer ____ y comer comida rica.",
          blankAnswer: "ejercicio",
          hint: "운동하다 = hacer ejercicio"
        },
        {
          mode: "type",
          partnerEs: "¡A mí también! ¿Has probado ya las tapas de este barrio?",
          partnerKo: "나도 그래! 이 동네 타파스 벌써 먹어 봤어?",
          promptKo: "아직 못 먹어 봤어. 좋은 곳 추천해 줄 수 있어?",
          answerEs: "Todavía no. ¿Me puedes recomendar un buen lugar?",
          alts: ["Aún no, ¿puedes recomendarme un buen sitio?", "Todavía no, ¿qué lugar me recomiendas?"],
          hint: "Todavía no = 아직 아니야"
        },
        {
          mode: "speak",
          partnerEs: "Claro, hay un bar increíble aquí cerca. ¿Te apetece ir mañana?",
          partnerKo: "당연하지, 이 근처에 끝내주는 바가 있어. 내일 같이 갈래?",
          promptKo: "응, 너무 좋지! 몇 시에 만날까?",
          answerEs: "¡Sí, me parece genial! ¿A qué hora quedamos?",
          alts: ["Sí, ¡qué buena idea! ¿A qué hora nos vemos?"],
          hint: "¿A qué hora quedamos? = 몇 시에 만날까?"
        },
        {
          mode: "tiles",
          partnerEs: "¿Qué tal a las siete en la plaza?",
          partnerKo: "광장에서 7시 어때?",
          promptKo: "좋아! 네 인스타그램이나 연락처 알려 줄래?",
          answerEs: "¡Vale! ¿Me pasas tu Instagram o tu número?",
          alts: ["Perfecto, ¿cuál es tu Instagram?", "Genial, ¿me das tu número?"],
          distractors: ["pasaporte", "recibo", "maleta"],
          hint: "¿Me pasas ~? = ~ 좀 알려 줄래?"
        },
        {
          mode: "speak",
          partnerEs: "¡Claro, apúntalo! Nos vemos mañana entonces.",
          partnerKo: "당연하지, 적어 둬! 그럼 내일 보자.",
          promptKo: "오늘 정말 즐거웠어, 내일 봐!",
          answerEs: "Lo pasé muy bien hoy, ¡hasta mañana!",
          alts: ["Me lo pasé genial hoy, ¡nos vemos mañana!", "Qué divertido hoy, ¡hasta mañana!"],
          hint: "Lo pasé muy bien = 정말 즐거웠어"
        }
      ]
    }
  ],

  freeTalkTopics: [
    {
      title: "마드리드 주말 계획 이야기하기",
      openingEs: "¡Hola! Qué gusto hablar contigo en español. ¿Cómo ha sido tu día hoy?",
      openingKo: "안녕! 스페인어로 대화하게 되어 반가워. 오늘 하루 어땠어?"
    },
    {
      title: "좋아하는 음식과 여행 이야기",
      openingEs: "¡Hola! Me encantaría saber qué comida te gusta más. ¿Has probado comida española?",
      openingKo: "안녕! 네가 제일 좋아하는 음식이 궁금해. 스페인 음식 먹어 본 적 있어?"
    },
    {
      title: "스페인어 공부와 일상 루틴",
      openingEs: "¡Buenas! ¿Por qué empezaste a estudiar español? Cuéntame un poco en español.",
      openingKo: "안녕! 왜 스페인어를 공부하기 시작했어? 스페인어로 조금 들려줘."
    }
  ],

  videos: [
    {
      id: "vid-qroo-its-me",
      videoId: "IclGxyQfV70",
      title: "스페인어에서는 \"It's Me\"라고 안 해요",
      channel: "Spanish With Qroo Paul",
      langTag: "EN 설명",
      duration: "3:05",
      level: "초급",
      summary: "영어 직역 습관을 깨고 원어민처럼 'Soy yo' 등 자연스러운 스페인어 어순과 감각을 잡는 3분 핵심 강의입니다."
    },
    {
      id: "vid-slow-restaurant",
      videoId: "trOksNki-QQ",
      title: "식당에서 자연스럽게 주문하는 초저속 스페인어",
      channel: "Easy Slow Spanish Conversation",
      langTag: "초저속 ES",
      duration: "2:59",
      level: "입문·초급",
      summary: "천천히 또박또박 들려주는 식당 주문 실전 표현 모음. 상황 게임 '식당' 전에 귀를 트기에 딱 좋습니다."
    },
    {
      id: "vid-cognates-1000",
      videoId: "5YocqSelZjs",
      title: "영어로 스페인어 단어 1,000개 익히는 12가지 규칙",
      channel: "Lirica",
      langTag: "EN 설명",
      duration: "3:47",
      level: "초급",
      summary: "-tion → -ción처럼 이미 아는 영어 단어를 스페인어 어휘로 즉시 바꾸는 규칙을 4분 만에 정리합니다."
    },
    {
      id: "vid-directions-tutor",
      videoId: "NI963NCIZJM",
      title: "스페인어로 길 묻고 방향 말하기 핵심 정리",
      channel: "The Language Tutor",
      langTag: "EN 설명",
      duration: "3:43",
      level: "초급",
      summary: "직진·좌회전·우회전·근처 위치 표현을 영어 설명과 함께 깔끔하게 익힐 수 있습니다."
    },
    {
      id: "vid-train-ticket",
      videoId: "C84R2VqABRQ",
      title: "기차표 사기 실전 대화 (느린 속도 & 보통 속도)",
      channel: "Lingua Stories",
      langTag: "느림+보통 ES",
      duration: "2:03",
      level: "입문·초급",
      summary: "같은 대화를 먼저 천천히 듣고, 이어서 원어민 정상 속도로 다시 들으며 리스닝 감각을 올립니다."
    },
    {
      id: "vid-roleplay-ali",
      videoId: "7OU9_C1JnFs",
      title: "초보자 인터랙티브 스페인어 롤플레이 회화",
      channel: "Español con Ali",
      langTag: "롤플레이 ES",
      duration: "3:18",
      level: "초급",
      summary: "상대방 질문에 잠시 멈춤 구간에서 직접 소리 내어 대답해 보는 참여형 스페인어 회화 영상입니다."
    },
    {
      id: "vid-a1-conversation",
      videoId: "XS2XKkjrE9U",
      title: "실생활 A1 스페인어 대화 & 필수 어휘",
      channel: "Maria and Diego",
      langTag: "A1 천천히 ES",
      duration: "3:31",
      level: "초급",
      summary: "남녀 두 화자가 천천히 주고받는 일상 대화로 실제 억양과 리듬을 익히기 좋습니다."
    },
    {
      id: "vid-greetings-101",
      videoId: "SoPiuMh6lnQ",
      title: "스페인어 인사 표현 기본 마스터",
      channel: "SpanishPod101",
      langTag: "EN 설명",
      duration: "2:48",
      level: "입문",
      summary: "시간대별 인사와 격식/비격식 인사법을 영어로 친절하게 정리해 주는 3분 워밍업 영상입니다."
    }
  ],

  offlineFreeTalkReplies: [
    { es: "¡Qué interesante! ¿Y qué más hiciste o planeas hacer?", ko: "흥미롭네! 그리고 또 뭘 했거나 할 계획이야?" },
    { es: "¡Muy bien dicho! Cuéntame un poco más sobre eso.", ko: "아주 잘 말했어! 그거에 대해 조금만 더 들려줘." },
    { es: "Entiendo perfectamente. ¿Te gusta hacer eso a menudo?", ko: "완전히 이해했어. 그걸 자주 하는 걸 좋아해?" },
    { es: "¡Qué buena idea! Si pudieras viajar a España mañana, ¿a qué ciudad irías?", ko: "좋은 생각이다! 내일 스페인으로 갈 수 있다면 어느 도시에 가고 싶어?" },
    { es: "¡Me encanta! ¿Y cuál es tu comida o bebida favorita allá?", ko: "너무 좋다! 거기서 제일 좋아하는 음식이나 음료는 뭐야?" },
    { es: "Qué bueno escucharte hablar así. ¿Qué te parece lo más difícil del español?", ko: "이렇게 말하는 걸 들으니 좋다. 스페인어에서 뭐가 제일 어려워?" },
    { es: "Totalmente normal, ¡con práctica cada día sale más natural! ¿Qué vas a hacer después de esta práctica?", ko: "완전 자연스러운 거야, 매일 연습하면 더 편해져! 이 연습 끝나고 뭐 할 거야?" },
    { es: "¡Suena genial! ¿Tienes alguna meta para este mes?", ko: "멋지다! 이번 달 목표가 있어?" },
    { es: "¡Mucho ánimo con eso! Ya casi terminamos los 10 turnos. ¿Alguna pregunta para mí?", ko: "응원할게! 이제 10턴 거의 다 왔어. 나한테 궁금한 거 있어?" },
    { es: "¡Excelente conversación hoy! Has hablado español muy bien. ¡Nos vemos en la próxima sesión!", ko: "오늘 대화 정말 훌륭했어! 스페인어 정말 잘했어. 다음 세션에 또 보자!" }
  ]
};
