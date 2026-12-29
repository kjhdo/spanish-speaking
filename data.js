/* HablaLab 2.1 — 14일 5단계 연결형 스페인어 회화 코스 (A1/A2/B1)
   1. 지난 시간 복습 → 2. 레벨별 유튜브 시청 → 3. 레벨별 표현 연습 → 4. 단어 연습 → 5. AI 자유 대화 */

window.HABLA_DATA = {
  "levels": {
    "a1": {
      "code": "a1",
      "label": "🌱 입문 A1",
      "desc": "3~5단어 짧고 바로 나오는 핵심 문장"
    },
    "a2": {
      "code": "a2",
      "label": "🌿 초급 A2",
      "desc": "5~8단어 자연스러운 여행·일상 회화"
    },
    "b1": {
      "code": "b1",
      "label": "🌳 중급 B1",
      "desc": "이유·부탁을 덧붙이는 풍부한 구어체"
    }
  },
  "days": [
    {
      "day": 1,
      "id": "day-1",
      "icon": "☕",
      "title": "카페 첫 주문",
      "theme": "카페",
      "goalKo": "카페에서 인사하고 음료·아이스·계산까지 4문장으로 끝내기",
      "patterns": [
        {
          "id": "d1-p1",
          "ko": "카페라떼 한 잔 주세요.",
          "a1": "Un café con leche, por favor.",
          "a2": "Hola, quisiera un café con leche, por favor.",
          "b1": "Buenos días, ¿me podría poner un café con leche, por favor?",
          "alts": [
            "Quiero un café con leche",
            "Un café con leche",
            "Quisiera un café con leche"
          ],
          "tip": "명사 + por favor만 붙여도 아주 자연스러운 주문이 됩니다."
        },
        {
          "id": "d1-p2",
          "ko": "아이스로 주세요.",
          "a1": "Con hielo, por favor.",
          "a2": "Lo quiero con hielo, por favor.",
          "b1": "Prefiero tomarlo con bastante hielo, por favor.",
          "alts": [
            "Con hielo",
            "Café con hielo"
          ],
          "tip": "con = ~을 넣어서 / hielo = 얼음 (h는 묵음! '이엘로')"
        },
        {
          "id": "d1-p3",
          "ko": "설탕은 빼 주세요.",
          "a1": "Sin azúcar, por favor.",
          "a2": "Lo prefiero sin azúcar, por favor.",
          "b1": "Sin azúcar, por favor, no me gusta muy dulce.",
          "alts": [
            "Sin azúcar",
            "No quiero azúcar"
          ],
          "tip": "sin = ~ 없이. con(넣고) / sin(빼고) 한 쌍으로 기억하세요!"
        },
        {
          "id": "d1-p4",
          "ko": "카드로 결제할 수 있나요?",
          "a1": "¿Puedo pagar con tarjeta?",
          "a2": "Disculpe, ¿puedo pagar con tarjeta?",
          "b1": "Perdone, ¿aceptan pago con tarjeta aquí?",
          "alts": [
            "¿Con tarjeta?",
            "¿Aceptan tarjeta?",
            "Puedo pagar con tarjeta"
          ],
          "tip": "pagar con tarjeta = 카드로 결제하다"
        }
      ],
      "dialogue": [
        {
          "partnerEs": "¡Hola! Buenos días. ¿Qué desea?",
          "partnerKo": "안녕하세요! 무엇을 드릴까요?",
          "patternIdx": 0
        },
        {
          "partnerEs": "¿Caliente o con hielo?",
          "partnerKo": "따뜻하게 드릴까요, 아이스로 드릴까요?",
          "patternIdx": 1
        },
        {
          "partnerEs": "¿Quiere azúcar?",
          "partnerKo": "설탕 넣어 드릴까요?",
          "patternIdx": 2
        },
        {
          "partnerEs": "Son tres euros.",
          "partnerKo": "3유로입니다.",
          "patternIdx": 3
        }
      ],
      "freeTalk": {
        "openingEs": "¡Hola! Bienvenido a mi café. ¿Qué te pongo hoy?",
        "openingKo": "안녕! 우리 카페에 온 걸 환영해. 오늘 뭐 마실래?",
        "missionKo": "방금 배운 café con leche, con hielo, sin azúcar, tarjeta를 써서 주문해 보세요!"
      },
      "vocab": [
        {
          "es": "café con leche",
          "ko": "카페라떼",
          "tip": "leche = 우유"
        },
        {
          "es": "con hielo",
          "ko": "아이스로 (얼음 넣고)",
          "tip": "hielo의 h는 묵음"
        },
        {
          "es": "sin azúcar",
          "ko": "설탕 없이",
          "tip": "sin = ~ 없이"
        },
        {
          "es": "tarjeta",
          "ko": "카드",
          "tip": "pagar con tarjeta = 카드 결제"
        }
      ],
      "videoIdRef": "vid-qroo-its-me"
    },
    {
      "day": 2,
      "id": "day-2",
      "icon": "🥐",
      "title": "카페 포장 & 와이파이",
      "theme": "카페 2",
      "goalKo": "빵 추가 주문, 포장/매장 선택, 와이파이 묻기",
      "patterns": [
        {
          "id": "d2-p1",
          "ko": "크루아상 하나도 주세요.",
          "a1": "Un croissant también, por favor.",
          "a2": "También quiero un croissant, por favor.",
          "b1": "Si tienen croissants recién hechos, deme uno también.",
          "alts": [
            "Quiero un croissant",
            "Un croissant, por favor"
          ],
          "tip": "también = ~도 역시 (추가 주문할 때 만능!)"
        },
        {
          "id": "d2-p2",
          "ko": "포장해 주세요.",
          "a1": "Para llevar, por favor.",
          "a2": "Es para llevar, por favor.",
          "b1": "Todo para llevar, por favor, tengo un poco de prisa.",
          "alts": [
            "Para llevar",
            "Lo quiero para llevar"
          ],
          "tip": "para llevar = 포장 / para tomar aquí = 매장 이용"
        },
        {
          "id": "d2-p3",
          "ko": "와이파이 비밀번호가 뭔가요?",
          "a1": "¿Cuál es la clave del wifi?",
          "a2": "¿Me puede dar la contraseña del wifi?",
          "b1": "Disculpe, ¿me podría decir cuál es la contraseña del wifi?",
          "alts": [
            "¿La contraseña del wifi?",
            "¿Tienen wifi?"
          ],
          "tip": "clave 또는 contraseña = 비밀번호"
        },
        {
          "id": "d2-p4",
          "ko": "감사합니다, 좋은 하루 보내세요!",
          "a1": "Gracias, ¡buen día!",
          "a2": "Muchas gracias, ¡que tenga un buen día!",
          "b1": "Muchísimas gracias por todo, ¡que tenga un excelente día!",
          "alts": [
            "Muchas gracias",
            "Gracias, igualmente"
          ],
          "tip": "가게를 나올 때 한마디 붙이면 원어민처럼 들립니다."
        }
      ],
      "dialogue": [
        {
          "partnerEs": "¿Algo de comer con su café?",
          "partnerKo": "커피랑 같이 드실 것도 필요하세요?",
          "patternIdx": 0
        },
        {
          "partnerEs": "¿Es para aquí o para llevar?",
          "partnerKo": "여기서 드시나요, 포장하시나요?",
          "patternIdx": 1
        },
        {
          "partnerEs": "Aquí tiene su pedido. ¿Necesita algo más?",
          "partnerKo": "주문하신 메뉴입니다. 더 필요한 거 있으세요?",
          "patternIdx": 2
        },
        {
          "partnerEs": "La clave es café123. ¡Hasta pronto!",
          "partnerKo": "비밀번호는 cafe123이에요. 또 오세요!",
          "patternIdx": 3
        }
      ],
      "freeTalk": {
        "openingEs": "¡Hola de nuevo! ¿Hoy tomas café aquí o para llevar?",
        "openingKo": "또 왔네! 오늘은 여기서 마실 거야, 포장해 갈 거야?",
        "missionKo": "어제(Day 1) 표현과 오늘 배운 para llevar, también, wifi를 섞어 말해 보세요!"
      },
      "vocab": [
        {
          "es": "también",
          "ko": "~도 역시",
          "tip": "추가 주문할 때 필수"
        },
        {
          "es": "para llevar",
          "ko": "포장(테이크아웃)",
          "tip": "반대: para tomar aquí"
        },
        {
          "es": "contraseña",
          "ko": "비밀번호",
          "tip": "clave도 같은 뜻"
        },
        {
          "es": "buen día",
          "ko": "좋은 하루",
          "tip": "작별 인사로 자주 사용"
        }
      ],
      "videoIdRef": "vid-slow-restaurant"
    },
    {
      "day": 3,
      "id": "day-3",
      "icon": "🍽️",
      "title": "식당 입장 & 메뉴 추천",
      "theme": "식당 1",
      "goalKo": "인원수 말하기, 메뉴판 요청, 추천 메뉴 묻기",
      "patterns": [
        {
          "id": "d3-p1",
          "ko": "두 명 자리 있나요?",
          "a1": "¿Hay mesa para dos?",
          "a2": "Hola, ¿tienen una mesa para dos?",
          "b1": "Buenas noches, no tengo reserva, ¿hay mesa para dos?",
          "alts": [
            "Mesa para dos, por favor",
            "¿Una mesa para dos?"
          ],
          "tip": "mesa para + 숫자 = ~인용 테이블"
        },
        {
          "id": "d3-p2",
          "ko": "메뉴판 좀 볼 수 있을까요?",
          "a1": "La carta, por favor.",
          "a2": "¿Me puede traer la carta, por favor?",
          "b1": "Disculpe, ¿podríamos ver la carta en español, por favor?",
          "alts": [
            "El menú, por favor",
            "¿Tiene la carta?"
          ],
          "tip": "스페인 식당 메뉴판은 la carta 또는 el menú!"
        },
        {
          "id": "d3-p3",
          "ko": "어떤 걸 추천해 주시겠어요?",
          "a1": "¿Qué me recomienda?",
          "a2": "¿Cuál es el plato del día?",
          "b1": "Todo se ve muy bien, ¿qué plato me recomienda hoy?",
          "alts": [
            "¿Qué recomienda?",
            "¿Qué me recomiendas?"
          ],
          "tip": "메뉴 고르기 어려울 때 가장 많이 쓰는 한 줄!"
        },
        {
          "id": "d3-p4",
          "ko": "물 한 병 주세요.",
          "a1": "Una botella de agua, por favor.",
          "a2": "Queremos una botella de agua sin gas.",
          "b1": "Para beber, tráiganos una botella de agua sin gas, por favor.",
          "alts": [
            "Agua, por favor",
            "Agua sin gas, por favor"
          ],
          "tip": "sin gas(생수) / con gas(탄산수)"
        }
      ],
      "dialogue": [
        {
          "partnerEs": "¡Buenas noches! Bienvenido.",
          "partnerKo": "안녕하세요! 어서 오세요.",
          "patternIdx": 0
        },
        {
          "partnerEs": "Sí, pase por aquí. Siéntese.",
          "partnerKo": "네, 이쪽으로 오셔서 앉으세요.",
          "patternIdx": 1
        },
        {
          "partnerEs": "Aquí tiene la carta.",
          "partnerKo": "여기 메뉴판입니다.",
          "patternIdx": 2
        },
        {
          "partnerEs": "La paella está buenísima hoy. ¿Y para beber?",
          "partnerKo": "오늘 파에야가 아주 좋아요. 음료는요?",
          "patternIdx": 3
        }
      ],
      "freeTalk": {
        "openingEs": "¡Buenas noches! ¿Mesa para cuántas personas?",
        "openingKo": "안녕하세요! 몇 분이신가요?",
        "missionKo": "자리 잡기부터 메뉴 추천, 물 주문까지 스페인어로 이어가 보세요!"
      },
      "vocab": [
        {
          "es": "mesa",
          "ko": "테이블(자리)",
          "tip": "mesa para dos = 2인석"
        },
        {
          "es": "la carta",
          "ko": "메뉴판",
          "tip": "스페인 식당 기본 표현"
        },
        {
          "es": "recomienda",
          "ko": "추천하다 (존칭)",
          "tip": "¿Qué me recomienda?"
        },
        {
          "es": "sin gas",
          "ko": "탄산 없는 (생수)",
          "tip": "탄산수는 con gas"
        }
      ],
      "videoIdRef": "vid-cognates-1000"
    },
    {
      "day": 4,
      "id": "day-4",
      "icon": "🥘",
      "title": "식당 식사 & 계산하기",
      "theme": "식당 2",
      "goalKo": "알레르기 말하기, 맛있다고 칭찬하기, 계산서 요청하기",
      "patterns": [
        {
          "id": "d4-p1",
          "ko": "저는 땅콩 알레르기가 있어요.",
          "a1": "Tengo alergia a los cacahuetes.",
          "a2": "Soy alérgico a los cacahuetes.",
          "b1": "Por favor, tengo alergia a los cacahuetes, ¿este plato lleva?",
          "alts": [
            "Soy alérgica a los cacahuetes",
            "Tengo alergia al maní"
          ],
          "tip": "Tengo alergia a ~ = ~ 알레르기가 있어요"
        },
        {
          "id": "d4-p2",
          "ko": "정말 맛있어요!",
          "a1": "¡Está muy rico!",
          "a2": "¡Está delicioso, me encanta!",
          "b1": "La comida está deliciosa, de verdad me encantó.",
          "alts": [
            "Está delicioso",
            "Muy rico",
            "Está buenísimo"
          ],
          "tip": "음식이 맛있을 때는 es가 아니라 estar 동사(está rico)를 써요!"
        },
        {
          "id": "d4-p3",
          "ko": "계산서 부탁드립니다.",
          "a1": "La cuenta, por favor.",
          "a2": "¿Me puede traer la cuenta, por favor?",
          "b1": "Ya terminamos, ¿nos podría traer la cuenta, por favor?",
          "alts": [
            "La cuenta",
            "Quiero pagar, por favor"
          ],
          "tip": "식당에서 가장 자주 쓰는 생존 표현 1위!"
        },
        {
          "id": "d4-p4",
          "ko": "따로 계산할게요.",
          "a1": "Por separado, por favor.",
          "a2": "Queremos pagar por separado.",
          "b1": "¿Podemos pagar por separado? Cada uno paga lo suyo.",
          "alts": [
            "Pagamos por separado",
            "Separado, por favor"
          ],
          "tip": "juntos(한 번에) / por separado(각자 따로)"
        }
      ],
      "dialogue": [
        {
          "partnerEs": "¿Tiene alguna alergia alimentaria?",
          "partnerKo": "혹시 음식 알레르기가 있으세요?",
          "patternIdx": 0
        },
        {
          "partnerEs": "¿Qué tal está la comida?",
          "partnerKo": "음식은 입에 맞으신가요?",
          "patternIdx": 1
        },
        {
          "partnerEs": "¿Desea postre o algo más?",
          "partnerKo": "디저트나 다른 거 더 필요하세요?",
          "patternIdx": 2
        },
        {
          "partnerEs": "¿Pagan juntos o por separado?",
          "partnerKo": "함께 결제하시나요, 따로 하시나요?",
          "patternIdx": 3
        }
      ],
      "freeTalk": {
        "openingEs": "¡Qué alegría que vinieras! ¿Qué tal estuvo tu comida hoy?",
        "openingKo": "와 줘서 반가워! 오늘 식사는 어땠어?",
        "missionKo": "맛 평가(está rico), 계산(la cuenta), 결제 방식을 말해 보세요!"
      },
      "vocab": [
        {
          "es": "alergia",
          "ko": "알레르기",
          "tip": "tengo alergia a ~"
        },
        {
          "es": "delicioso",
          "ko": "아주 맛있는",
          "tip": "rico도 회화에서 최빈출"
        },
        {
          "es": "la cuenta",
          "ko": "계산서",
          "tip": "La cuenta, por favor"
        },
        {
          "es": "por separado",
          "ko": "따로(각자)",
          "tip": "함께는 juntos"
        }
      ],
      "videoIdRef": "vid-directions-tutor"
    },
    {
      "day": 5,
      "id": "day-5",
      "icon": "🗺️",
      "title": "길 묻기 기본",
      "theme": "길 묻기 1",
      "goalKo": "도움 요청, 위치 묻기, 천천히 말해달라고 부탁하기",
      "patterns": [
        {
          "id": "d5-p1",
          "ko": "실례합니다, 좀 도와주실 수 있나요?",
          "a1": "Perdón, ¿me puede ayudar?",
          "a2": "Disculpe, ¿me puede ayudar, por favor?",
          "b1": "Perdone la molestia, ¿me podría ayudar un momento?",
          "alts": [
            "¿Me puede ayudar, por favor?",
            "Disculpe, ¿puede ayudarme?"
          ],
          "tip": "길에서 말을 걸 때는 Perdón 또는 Disculpe로 시작!"
        },
        {
          "id": "d5-p2",
          "ko": "지하철역이 어디에 있나요?",
          "a1": "¿Dónde está el metro?",
          "a2": "¿Dónde está la estación de metro?",
          "b1": "Estoy buscando la estación de metro más cercana, ¿dónde está?",
          "alts": [
            "¿Dónde queda el metro?",
            "Donde esta el metro"
          ],
          "tip": "¿Dónde está + 장소? = ~가 어디에 있나요?"
        },
        {
          "id": "d5-p3",
          "ko": "걸어서 먼가요?",
          "a1": "¿Está lejos caminando?",
          "a2": "¿Cuánto se tarda caminando?",
          "b1": "¿Se puede llegar caminando o es mejor tomar el metro?",
          "alts": [
            "¿Está lejos?",
            "¿Está cerca de aquí?"
          ],
          "tip": "lejos(멀다) / cerca(가깝다) / caminando(걸어서)"
        },
        {
          "id": "d5-p4",
          "ko": "조금만 더 천천히 말씀해 주세요.",
          "a1": "Más despacio, por favor.",
          "a2": "¿Puede hablar más despacio, por favor?",
          "b1": "No entiendo muy bien, ¿podría hablar un poco más despacio?",
          "alts": [
            "Un poco más despacio",
            "Habla más despacio"
          ],
          "tip": "원어민이 너무 빠를 때 당황하지 말고 바로 꺼내세요!"
        }
      ],
      "dialogue": [
        {
          "partnerEs": "Hola, dime.",
          "partnerKo": "네, 말씀하세요.",
          "patternIdx": 0
        },
        {
          "partnerEs": "Claro, ¿qué estás buscando?",
          "partnerKo": "물론이죠, 어디를 찾으세요?",
          "patternIdx": 1
        },
        {
          "partnerEs": "Sigue todo recto y gira a la izquierda.",
          "partnerKo": "쭉 직진해서 왼쪽으로 도세요.",
          "patternIdx": 2
        },
        {
          "partnerEs": "Son solo cinco minutos, cruzas la plaza y está justo enfrente.",
          "partnerKo": "5분밖에 안 걸려요, 광장 건너면 바로 앞이에요.",
          "patternIdx": 3
        }
      ],
      "freeTalk": {
        "openingEs": "¡Hola! Pareces un poco perdido. ¿A dónde quieres ir?",
        "openingKo": "안녕! 길을 좀 찾는 것 같네. 어디로 가고 싶어?",
        "missionKo": "가고 싶은 장소와 거리, 천천히 말해달라는 부탁을 스페인어로 해 보세요!"
      },
      "vocab": [
        {
          "es": "ayudar",
          "ko": "돕다",
          "tip": "¿Me puede ayudar?"
        },
        {
          "es": "estación",
          "ko": "역(정거장)",
          "tip": "estación de metro"
        },
        {
          "es": "lejos",
          "ko": "먼",
          "tip": "가까운 = cerca"
        },
        {
          "es": "despacio",
          "ko": "천천히",
          "tip": "Más despacio, por favor"
        }
      ],
      "videoIdRef": "vid-train-ticket"
    },
    {
      "day": 6,
      "id": "day-6",
      "icon": "🚇",
      "title": "지하철 & 교통편",
      "theme": "이동",
      "goalKo": "호선 묻기, 환승 여부 확인, 이해했다고 답하기",
      "patterns": [
        {
          "id": "d6-p1",
          "ko": "몇 호선을 타야 하나요?",
          "a1": "¿Qué línea debo tomar?",
          "a2": "¿Qué línea tomo para ir al centro?",
          "b1": "Disculpe, ¿qué línea de metro debo tomar para llegar al museo?",
          "alts": [
            "¿Qué línea tomo?",
            "¿Cuál línea es?"
          ],
          "tip": "tomar la línea = ~호선을 타다"
        },
        {
          "id": "d6-p2",
          "ko": "갈아타야 하나요?",
          "a1": "¿Tengo que cambiar?",
          "a2": "¿Tengo que hacer transbordo?",
          "b1": "¿Va directo o tengo que hacer transbordo en alguna estación?",
          "alts": [
            "¿Hay transbordo?",
            "¿Debo hacer transbordo?"
          ],
          "tip": "hacer transbordo = 환승하다"
        },
        {
          "id": "d6-p3",
          "ko": "표 한 장 주세요.",
          "a1": "Un billete, por favor.",
          "a2": "Quisiera un billete de ida, por favor.",
          "b1": "Hola, necesito un billete sencillo para el metro, por favor.",
          "alts": [
            "Un boleto, por favor",
            "Quiero un billete"
          ],
          "tip": "스페인에서는 표를 billete(비예떼), 중남미는 boleto!"
        },
        {
          "id": "d6-p4",
          "ko": "아, 이제 이해했어요!",
          "a1": "Ah, ahora entiendo.",
          "a2": "Ah, ya entiendo perfectamente.",
          "b1": "Ahora sí lo entiendo todo perfectamente, ¡mil gracias!",
          "alts": [
            "Ya entiendo",
            "Entendido, gracias"
          ],
          "tip": "entiendo = 이해해요 / no entiendo = 이해 못 했어요"
        }
      ],
      "dialogue": [
        {
          "partnerEs": "¿A dónde vas en metro?",
          "partnerKo": "지하철 타고 어디 가시나요?",
          "patternIdx": 0
        },
        {
          "partnerEs": "Toma la línea dos dirección Sol.",
          "partnerKo": "솔 방면 2호선을 타세요.",
          "patternIdx": 1
        },
        {
          "partnerEs": "No, va directo. Puedes comprar tu billete aquí.",
          "partnerKo": "아니요 직통이에요. 여기서 표 사시면 돼요.",
          "patternIdx": 2
        },
        {
          "partnerEs": "Son dos euros. Bájate en tres paradas.",
          "partnerKo": "2유로예요. 세 정거장 뒤에 내리세요.",
          "patternIdx": 3
        }
      ],
      "freeTalk": {
        "openingEs": "¡Hola! Estás en la estación de metro. ¿A dónde vas hoy?",
        "openingKo": "안녕! 지금 지하철역에 있네. 오늘 어디 가려고?",
        "missionKo": "목적지, 노선, 환승 여부를 물어보며 대화를 이어가 보세요!"
      },
      "vocab": [
        {
          "es": "línea",
          "ko": "노선(호선)",
          "tip": "línea dos = 2호선"
        },
        {
          "es": "transbordo",
          "ko": "환승",
          "tip": "hacer transbordo"
        },
        {
          "es": "billete",
          "ko": "표(티켓)",
          "tip": "중남미에서는 boleto"
        },
        {
          "es": "entiendo",
          "ko": "이해해요",
          "tip": "entender의 1인칭 현재"
        }
      ],
      "videoIdRef": "vid-roleplay-ali"
    },
    {
      "day": 7,
      "id": "day-7",
      "icon": "🛍️",
      "title": "시장 & 쇼핑 기본",
      "theme": "쇼핑 1",
      "goalKo": "가격 묻기, 구경만 하기, 다른 사이즈 요청하기",
      "patterns": [
        {
          "id": "d7-p1",
          "ko": "이거 얼마예요?",
          "a1": "¿Cuánto cuesta esto?",
          "a2": "Hola, ¿cuánto cuesta esto, por favor?",
          "b1": "Disculpe, ¿me puede decir cuánto cuesta esta chaqueta?",
          "alts": [
            "¿Cuánto vale esto?",
            "¿Cuánto es?"
          ],
          "tip": "¿Cuánto cuesta? = 얼마예요? (가장 핵심 쇼핑 문장!)"
        },
        {
          "id": "d7-p2",
          "ko": "그냥 구경만 하고 있어요.",
          "a1": "Solo estoy mirando, gracias.",
          "a2": "Gracias, solo estoy mirando un poco.",
          "b1": "Muchas gracias, por ahora solo estoy mirando, si necesito algo le aviso.",
          "alts": [
            "Solo miro, gracias",
            "Estoy mirando"
          ],
          "tip": "직원이 말 걸 때 부담 없이 쓸 수 있는 필수 문장!"
        },
        {
          "id": "d7-p3",
          "ko": "다른 사이즈 있나요?",
          "a1": "¿Tiene otra talla?",
          "a2": "¿Tiene esto en otra talla?",
          "b1": "Me gusta mucho esto, ¿lo tiene en una talla más grande?",
          "alts": [
            "¿Hay otra talla?",
            "¿Tienen talla M?"
          ],
          "tip": "talla = 옷/신발 사이즈"
        },
        {
          "id": "d7-p4",
          "ko": "이거 입어 봐도 될까요?",
          "a1": "¿Me lo puedo probar?",
          "a2": "Disculpe, ¿me puedo probar esto?",
          "b1": "¿Me lo puedo probar? ¿Dónde están los probadores?",
          "alts": [
            "¿Puedo probármelo?",
            "¿Puedo probarlo?"
          ],
          "tip": "probar = 맛보다·입어보다 (시장·옷가게 둘 다 쓰여요!)"
        }
      ],
      "dialogue": [
        {
          "partnerEs": "¡Hola! ¿Le gusta algo de la tienda?",
          "partnerKo": "안녕하세요! 마음에 드는 게 있으세요?",
          "patternIdx": 0
        },
        {
          "partnerEs": "Cuesta veinticinco euros. ¿Le ayudo con algo más?",
          "partnerKo": "25유로예요. 다른 것도 도와드릴까요?",
          "patternIdx": 1
        },
        {
          "partnerEs": "Perfecto, mire tranquilo. ¿Qué tal esta camiseta?",
          "partnerKo": "네, 편하게 보세요. 이 티셔츠는 어떠세요?",
          "patternIdx": 2
        },
        {
          "partnerEs": "Sí, tenemos talla M y L.",
          "partnerKo": "네, M이랑 L 사이즈 있어요.",
          "patternIdx": 3
        }
      ],
      "freeTalk": {
        "openingEs": "¡Bienvenido a la tienda! ¿Buscas algo especial hoy?",
        "openingKo": "가게에 오신 걸 환영해요! 오늘 특별히 찾는 게 있나요?",
        "missionKo": "가격(¿Cuánto cuesta?), 구경(mirando), 사이즈(talla)를 써서 쇼핑해 보세요!"
      },
      "vocab": [
        {
          "es": "cuesta",
          "ko": "가격이 ~이다",
          "tip": "¿Cuánto cuesta?"
        },
        {
          "es": "mirando",
          "ko": "보는 중",
          "tip": "Solo estoy mirando"
        },
        {
          "es": "talla",
          "ko": "사이즈",
          "tip": "옷·신발 크기"
        },
        {
          "es": "probar",
          "ko": "입어보다·맛보다",
          "tip": "¿Me lo puedo probar?"
        }
      ],
      "videoIdRef": "vid-a1-conversation"
    },
    {
      "day": 8,
      "id": "day-8",
      "icon": "🍊",
      "title": "시장 시식 & 현금 결제",
      "theme": "시장 2",
      "goalKo": "맛보기 요청, 무게로 주문, 현금 결제, 영수증 요청",
      "patterns": [
        {
          "id": "d8-p1",
          "ko": "하나 맛봐도 될까요?",
          "a1": "¿Puedo probar una?",
          "a2": "Se ven muy ricas, ¿puedo probar una?",
          "b1": "Qué buena pinta tienen estas naranjas, ¿puedo probar una?",
          "alts": [
            "¿Se puede probar?",
            "¿Puedo probar?"
          ],
          "tip": "시장 과일·치즈 코너에서 바로 써먹는 한 줄!"
        },
        {
          "id": "d8-p2",
          "ko": "반 킬로만 주세요.",
          "a1": "Medio kilo, por favor.",
          "a2": "Deme medio kilo, por favor.",
          "b1": "Están riquísimas, póngame medio kilo por favor.",
          "alts": [
            "Quiero medio kilo",
            "Un kilo, por favor"
          ],
          "tip": "medio kilo = 반 킬로(500g) / un kilo = 1킬로"
        },
        {
          "id": "d8-p3",
          "ko": "현금으로 계산할게요.",
          "a1": "Pago en efectivo.",
          "a2": "Le pago en efectivo, por favor.",
          "b1": "No hay problema, hoy prefiero pagar en efectivo.",
          "alts": [
            "En efectivo",
            "Con efectivo"
          ],
          "tip": "en efectivo(현금) vs con tarjeta(카드)"
        },
        {
          "id": "d8-p4",
          "ko": "영수증 하나 주세요.",
          "a1": "Un recibo, por favor.",
          "a2": "¿Me puede dar un recibo, por favor?",
          "b1": "Disculpe, ¿me podría dar el recibo o la factura, por favor?",
          "alts": [
            "El recibo, por favor",
            "¿Tiene recibo?"
          ],
          "tip": "recibo 또는 ticket = 영수증"
        }
      ],
      "dialogue": [
        {
          "partnerEs": "¡Hola! Hoy tengo naranjas muy dulces.",
          "partnerKo": "안녕하세요! 오늘 오렌지가 엄청 달아요.",
          "patternIdx": 0
        },
        {
          "partnerEs": "¡Claro, prueba! ¿Cuánto quieres llevar?",
          "partnerKo": "물론이죠, 드셔 보세요! 얼마나 드릴까요?",
          "patternIdx": 1
        },
        {
          "partnerEs": "Son tres euros. ¿Tarjeta o efectivo?",
          "partnerKo": "3유로예요. 카드인가요 현금인가요?",
          "patternIdx": 2
        },
        {
          "partnerEs": "Aquí tiene su cambio. ¿Algo más?",
          "partnerKo": "여기 거스름돈입니다. 더 필요한 거 있으세요?",
          "patternIdx": 3
        }
      ],
      "freeTalk": {
        "openingEs": "¡Buenos días! Bienvenido al mercado. ¿Qué fruta te gusta más?",
        "openingKo": "좋은 아침! 시장에 잘 왔어. 어떤 과일을 제일 좋아해?",
        "missionKo": "과일 시식·주문·현금 결제를 시장 상인과 대화해 보세요!"
      },
      "vocab": [
        {
          "es": "dulces",
          "ko": "달콤한",
          "tip": "과일 맛 표현"
        },
        {
          "es": "medio kilo",
          "ko": "반 킬로(500g)",
          "tip": "시장 무게 주문 기본"
        },
        {
          "es": "en efectivo",
          "ko": "현금으로",
          "tip": "반대: con tarjeta"
        },
        {
          "es": "recibo",
          "ko": "영수증",
          "tip": "ticket도 자주 씀"
        }
      ],
      "videoIdRef": "vid-greetings-101"
    },
    {
      "day": 9,
      "id": "day-9",
      "icon": "🏨",
      "title": "호텔 체크인",
      "theme": "호텔 1",
      "goalKo": "예약 확인, 여권 제시, 엘리베이터 위치, 조식 시간 묻기",
      "patterns": [
        {
          "id": "d9-p1",
          "ko": "안녕하세요, 예약했습니다.",
          "a1": "Hola, tengo una reserva.",
          "a2": "Buenas tardes, quiero hacer el check-in. Tengo una reserva.",
          "b1": "Buenas tardes, tengo una reserva a mi nombre para tres noches.",
          "alts": [
            "Tengo una reserva",
            "Quiero hacer el check-in"
          ],
          "tip": "tengo una reserva = 예약이 있어요 (식당·호텔 공용!)"
        },
        {
          "id": "d9-p2",
          "ko": "여기 제 여권 있습니다.",
          "a1": "Aquí tiene mi pasaporte.",
          "a2": "Sí, claro. Aquí tiene mi pasaporte.",
          "b1": "Por supuesto, aquí tiene mi pasaporte y la confirmación.",
          "alts": [
            "Aquí está mi pasaporte",
            "Mi pasaporte"
          ],
          "tip": "aquí tiene = 여기 있습니다 (정중하게 건넬 때)"
        },
        {
          "id": "d9-p3",
          "ko": "엘리베이터는 어디에 있나요?",
          "a1": "¿Dónde está el ascensor?",
          "a2": "Gracias, ¿dónde está el ascensor?",
          "b1": "Perdone, llevo una maleta pesada, ¿dónde está el ascensor?",
          "alts": [
            "¿Dónde queda el ascensor?",
            "¿El ascensor?"
          ],
          "tip": "스페인 엘리베이터 = ascensor(아센소르)"
        },
        {
          "id": "d9-p4",
          "ko": "조식은 몇 시인가요?",
          "a1": "¿A qué hora es el desayuno?",
          "a2": "Disculpe, ¿a qué hora sirven el desayuno?",
          "b1": "¿De qué hora a qué hora es el desayuno mañana?",
          "alts": [
            "¿Cuándo es el desayuno?",
            "¿Hora del desayuno?"
          ],
          "tip": "¿A qué hora es ~? = ~는 몇 시인가요?"
        }
      ],
      "dialogue": [
        {
          "partnerEs": "Buenas tardes, bienvenido al hotel.",
          "partnerKo": "안녕하세요, 호텔에 오신 것을 환영합니다.",
          "patternIdx": 0
        },
        {
          "partnerEs": "Perfecto. ¿Me muestra su pasaporte, por favor?",
          "partnerKo": "좋습니다. 여권 좀 보여주시겠어요?",
          "patternIdx": 1
        },
        {
          "partnerEs": "Su habitación es la 405, en el cuarto piso.",
          "partnerKo": "객실은 4층 405호입니다.",
          "patternIdx": 2
        },
        {
          "partnerEs": "El ascensor está a la derecha. El desayuno está incluido.",
          "partnerKo": "엘리베이터는 오른쪽에 있어요. 조식 포함입니다.",
          "patternIdx": 3
        }
      ],
      "freeTalk": {
        "openingEs": "¡Bienvenido al hotel! ¿Cómo fue tu viaje hasta aquí?",
        "openingKo": "호텔에 오신 걸 환영해요! 여기까지 오는 여행은 어땠나요?",
        "missionKo": "체크인, 방 번호, 조식 시간, 시설을 호텔 직원에게 물어보세요!"
      },
      "vocab": [
        {
          "es": "reserva",
          "ko": "예약",
          "tip": "Tengo una reserva"
        },
        {
          "es": "pasaporte",
          "ko": "여권",
          "tip": "체크인 필수 단어"
        },
        {
          "es": "ascensor",
          "ko": "엘리베이터",
          "tip": "스페인 표준어"
        },
        {
          "es": "desayuno",
          "ko": "아침 식사(조식)",
          "tip": "¿A qué hora es el desayuno?"
        }
      ],
      "videoIdRef": "vid-qroo-its-me"
    },
    {
      "day": 10,
      "id": "day-10",
      "icon": "🧳",
      "title": "호텔 요청 & 체크아웃",
      "theme": "호텔 2",
      "goalKo": "수건 추가, 짐 보관, 늦은 체크아웃, 감사 인사",
      "patterns": [
        {
          "id": "d10-p1",
          "ko": "수건 하나 더 주실 수 있나요?",
          "a1": "Una toalla más, por favor.",
          "a2": "¿Me puede dar una toalla más, por favor?",
          "b1": "Disculpe, ¿podrían subir una toalla más a mi habitación?",
          "alts": [
            "Necesito una toalla más",
            "¿Tiene otra toalla?"
          ],
          "tip": "명사 + más = ~ 하나 더!"
        },
        {
          "id": "d10-p2",
          "ko": "짐을 맡길 수 있나요?",
          "a1": "¿Puedo dejar mi maleta?",
          "a2": "¿Puedo dejar mi equipaje aquí?",
          "b1": "Mi vuelo sale por la noche, ¿puedo dejar mi equipaje después del check-out?",
          "alts": [
            "¿Puedo guardar mi maleta?",
            "¿Guardan equipaje?"
          ],
          "tip": "maleta(캐리어) / equipaje(짐 전체)"
        },
        {
          "id": "d10-p3",
          "ko": "조금 늦게 체크아웃해도 될까요?",
          "a1": "¿Puedo salir más tarde?",
          "a2": "¿Es posible hacer check-out más tarde?",
          "b1": "Disculpe, ¿sería posible hacer el check-out a la una?",
          "alts": [
            "¿Check-out más tarde?",
            "Salir un poco más tarde"
          ],
          "tip": "más tarde = 더 늦게"
        },
        {
          "id": "d10-p4",
          "ko": "도와주셔서 정말 감사합니다.",
          "a1": "Muchas gracias por su ayuda.",
          "a2": "Muchas gracias, es usted muy amable.",
          "b1": "Se lo agradezco muchísimo, ha sido una estancia maravillosa.",
          "alts": [
            "Muchas gracias",
            "Gracias por tu ayuda"
          ],
          "tip": "por su ayuda = 도와주셔서"
        }
      ],
      "dialogue": [
        {
          "partnerEs": "Recepción, buenos días. ¿En qué le ayudo?",
          "partnerKo": "프런트입니다, 무엇을 도와드릴까요?",
          "patternIdx": 0
        },
        {
          "partnerEs": "Claro, se la subimos enseguida. ¿Algo más?",
          "partnerKo": "네 바로 올려드릴게요. 다른 건요?",
          "patternIdx": 1
        },
        {
          "partnerEs": "Sí, tenemos consigna gratuita en recepción.",
          "partnerKo": "네, 무료 짐 보관소가 있어요.",
          "patternIdx": 2
        },
        {
          "partnerEs": "Sí, hasta la una sin costo extra.",
          "partnerKo": "네, 1시까지 무료로 가능하세요.",
          "patternIdx": 3
        }
      ],
      "freeTalk": {
        "openingEs": "Buenos días, ¿ya está listo para el check-out hoy?",
        "openingKo": "좋은 아침이에요, 오늘 체크아웃 준비되셨나요?",
        "missionKo": "짐 보관(equipaje), 체크아웃 시간, 숙박 소감을 말해 보세요!"
      },
      "vocab": [
        {
          "es": "toalla",
          "ko": "수건",
          "tip": "Una toalla más"
        },
        {
          "es": "equipaje",
          "ko": "짐(수하물)",
          "tip": "캐리어는 maleta"
        },
        {
          "es": "más tarde",
          "ko": "더 늦게",
          "tip": "반대: más temprano"
        },
        {
          "es": "amable",
          "ko": "친절한",
          "tip": "Es usted muy amable"
        }
      ],
      "videoIdRef": "vid-slow-restaurant"
    },
    {
      "day": 11,
      "id": "day-11",
      "icon": "🚕",
      "title": "택시 타고 공항 가기",
      "theme": "택시",
      "goalKo": "목적지 말하기, 소요 시간 묻기, 에어컨 요청, 정차 요청",
      "patterns": [
        {
          "id": "d11-p1",
          "ko": "공항으로 가 주세요.",
          "a1": "Al aeropuerto, por favor.",
          "a2": "Hola, al aeropuerto, por favor.",
          "b1": "Buenos días, lléveme al aeropuerto, terminal cuatro, por favor.",
          "alts": [
            "Voy al aeropuerto",
            "Lléveme al aeropuerto"
          ],
          "tip": "a + el = al! 'al aeropuerto' (공항으로)"
        },
        {
          "id": "d11-p2",
          "ko": "얼마나 걸리나요?",
          "a1": "¿Cuánto tiempo tardamos?",
          "a2": "¿Cuánto tardamos en llegar?",
          "b1": "Veo un poco de tráfico, ¿cuánto tiempo tardaremos en llegar?",
          "alts": [
            "¿Cuánto se tarda?",
            "¿Cuánto falta?"
          ],
          "tip": "tardar = 시간이 걸리다"
        },
        {
          "id": "d11-p3",
          "ko": "에어컨 좀 켜 주시겠어요?",
          "a1": "¿Puede poner el aire?",
          "a2": "¿Puede poner el aire acondicionado, por favor?",
          "b1": "Hace un poco de calor, ¿podría poner el aire acondicionado?",
          "alts": [
            "El aire acondicionado, por favor",
            "Hace calor"
          ],
          "tip": "poner el aire = 에어컨 켜다"
        },
        {
          "id": "d11-p4",
          "ko": "여기에 세워 주세요.",
          "a1": "Pare aquí, por favor.",
          "a2": "Puede parar aquí en la entrada, por favor.",
          "b1": "Justo aquí delante de la puerta está perfecto, muchas gracias.",
          "alts": [
            "Aquí está bien",
            "Aquí, por favor"
          ],
          "tip": "pare aquí = 여기 세워 주세요"
        }
      ],
      "dialogue": [
        {
          "partnerEs": "Buenas, ¿a dónde vamos?",
          "partnerKo": "안녕하세요, 어디로 가실까요?",
          "patternIdx": 0
        },
        {
          "partnerEs": "Perfecto. Hoy hay un poco de tráfico.",
          "partnerKo": "알겠습니다. 오늘은 차가 좀 막히네요.",
          "patternIdx": 1
        },
        {
          "partnerEs": "Unos veinte minutos. ¿Tiene calor?",
          "partnerKo": "20분 정도 걸려요. 더우세요?",
          "patternIdx": 2
        },
        {
          "partnerEs": "Ya llegamos al aeropuerto. ¿Lo dejo aquí?",
          "partnerKo": "공항 다 왔습니다. 여기 내려드릴까요?",
          "patternIdx": 3
        }
      ],
      "freeTalk": {
        "openingEs": "¡Buenas! Sube al taxi. ¿A dónde te llevo hoy?",
        "openingKo": "안녕! 택시 타세요. 오늘 어디로 모실까요?",
        "missionKo": "목적지, 소요 시간, 비행기 시간을 택시 기사와 이야기해 보세요!"
      },
      "vocab": [
        {
          "es": "aeropuerto",
          "ko": "공항",
          "tip": "Al aeropuerto, por favor"
        },
        {
          "es": "tráfico",
          "ko": "교통 체증",
          "tip": "Hay tráfico"
        },
        {
          "es": "aire",
          "ko": "에어컨(공기)",
          "tip": "aire acondicionado"
        },
        {
          "es": "entrada",
          "ko": "입구",
          "tip": "출구는 salida"
        }
      ],
      "videoIdRef": "vid-cognates-1000"
    },
    {
      "day": 12,
      "id": "day-12",
      "icon": "💊",
      "title": "약국에서 증상 말하기",
      "theme": "약국",
      "goalKo": "두통·열 설명, 기간 말하기, 복용법 묻기, 졸림 여부 확인",
      "patterns": [
        {
          "id": "d12-p1",
          "ko": "머리가 아프고 열이 있어요.",
          "a1": "Me duele la cabeza.",
          "a2": "Me duele la cabeza y tengo fiebre.",
          "b1": "Hola, me duele bastante la cabeza y creo que tengo un poco de fiebre.",
          "alts": [
            "Tengo dolor de cabeza",
            "Tengo fiebre"
          ],
          "tip": "Me duele + 신체 부위 = ~가 아파요"
        },
        {
          "id": "d12-p2",
          "ko": "어젯밤부터 이랬어요.",
          "a1": "Desde anoche.",
          "a2": "Empezó desde anoche.",
          "b1": "Me siento así desde anoche y no pude dormir bien.",
          "alts": [
            "Desde ayer",
            "Empezó ayer"
          ],
          "tip": "desde = ~부터 / anoche = 어젯밤"
        },
        {
          "id": "d12-p3",
          "ko": "이 약은 어떻게 먹나요?",
          "a1": "¿Cómo tomo esto?",
          "a2": "¿Cómo debo tomar este medicamento?",
          "b1": "¿Cuántas pastillas debo tomar al día y después de comer?",
          "alts": [
            "¿Cómo se toma?",
            "¿Cuántas pastillas tomo?"
          ],
          "tip": "약을 먹다는 comer가 아니라 tomar를 써요!"
        },
        {
          "id": "d12-p4",
          "ko": "이 약 먹으면 졸린가요?",
          "a1": "¿Da sueño?",
          "a2": "¿Este medicamento da sueño?",
          "b1": "Todavía tengo que caminar hoy, ¿esta medicina da sueño?",
          "alts": [
            "¿Produce sueño?",
            "¿Me da sueño?"
          ],
          "tip": "dar sueño = 졸리게 하다"
        }
      ],
      "dialogue": [
        {
          "partnerEs": "Hola, buenas tardes. ¿Qué le ocurre?",
          "partnerKo": "안녕하세요, 어디가 불편하세요?",
          "patternIdx": 0
        },
        {
          "partnerEs": "¿Desde cuándo tiene dolor?",
          "partnerKo": "언제부터 아프셨나요?",
          "patternIdx": 1
        },
        {
          "partnerEs": "Le recomiendo este paracetamol.",
          "partnerKo": "이 파라세타몰을 추천해 드려요.",
          "patternIdx": 2
        },
        {
          "partnerEs": "Una pastilla cada ocho horas.",
          "partnerKo": "8시간마다 한 알씩 드세요.",
          "patternIdx": 3
        }
      ],
      "freeTalk": {
        "openingEs": "Hola, bienvenido a la farmacia. ¿Cómo te sientes hoy?",
        "openingKo": "안녕하세요, 약국입니다. 오늘 몸 상태가 어떠신가요?",
        "missionKo": "증상, 기간, 약 복용법을 약사에게 직접 질문해 보세요!"
      },
      "vocab": [
        {
          "es": "cabeza",
          "ko": "머리",
          "tip": "Me duele la cabeza"
        },
        {
          "es": "fiebre",
          "ko": "열",
          "tip": "Tengo fiebre"
        },
        {
          "es": "anoche",
          "ko": "어젯밤",
          "tip": "Desde anoche"
        },
        {
          "es": "sueño",
          "ko": "졸음(잠)",
          "tip": "dar sueño = 졸리다"
        }
      ],
      "videoIdRef": "vid-directions-tutor"
    },
    {
      "day": 13,
      "id": "day-13",
      "icon": "👋",
      "title": "새 친구 만나서 인사하기",
      "theme": "대화 1",
      "goalKo": "반가움 표현, 출신 말하기, 스페인어 공부 중이라고 말하기",
      "patterns": [
        {
          "id": "d13-p1",
          "ko": "만나서 반가워, 난 한국에서 왔어.",
          "a1": "Mucho gusto. Soy de Corea.",
          "a2": "¡Hola! Mucho gusto, soy de Corea del Sur.",
          "b1": "¡Encantado de conocerte! Vengo de Corea y estoy de viaje.",
          "alts": [
            "Encantado, soy de Corea",
            "Soy de Corea"
          ],
          "tip": "Mucho gusto / Encantado(a) = 만나서 반가워요"
        },
        {
          "id": "d13-p2",
          "ko": "스페인어를 공부하고 있어.",
          "a1": "Estoy estudiando español.",
          "a2": "Estoy estudiando español todos los días.",
          "b1": "Llevo tiempo estudiando español, pero todavía quiero hablar mejor.",
          "alts": [
            "Estudio español",
            "Aprendo español"
          ],
          "tip": "estar + -ndo = ~하고 있는 중이야"
        },
        {
          "id": "d13-p3",
          "ko": "아직 말하는 게 조금 어려워.",
          "a1": "Todavía me cuesta hablar.",
          "a2": "Hablar todavía es un poco difícil.",
          "b1": "Entiendo bastante bien, pero todavía me cuesta hablar rápido.",
          "alts": [
            "Es difícil hablar",
            "Me cuesta hablar"
          ],
          "tip": "me cuesta + 동사 = ~하는 게 어려워요 (원어민 최빈출!)"
        },
        {
          "id": "d13-p4",
          "ko": "마드리드가 정말 마음에 들어.",
          "a1": "Me encanta Madrid.",
          "a2": "Me encanta Madrid, es muy bonito.",
          "b1": "Me encanta el ambiente de Madrid y la comida es increíble.",
          "alts": [
            "Me gusta mucho Madrid",
            "Madrid es genial"
          ],
          "tip": "Me gusta(좋아해)보다 강한 감정 = Me encanta!"
        }
      ],
      "dialogue": [
        {
          "partnerEs": "¡Hola! Soy Carlos. ¿De dónde eres?",
          "partnerKo": "안녕! 난 카를로스야. 어디서 왔어?",
          "patternIdx": 0
        },
        {
          "partnerEs": "¡Qué genial! Hablas español muy bien.",
          "partnerKo": "멋지다! 스페인어 정말 잘하네.",
          "patternIdx": 1
        },
        {
          "partnerEs": "¿Qué te parece lo más difícil del español?",
          "partnerKo": "스페인어에서 뭐가 제일 어려워?",
          "patternIdx": 2
        },
        {
          "partnerEs": "¡Lo haces súper bien! ¿Te gusta la ciudad?",
          "partnerKo": "엄청 잘하는데! 이 도시는 마음에 들어?",
          "patternIdx": 3
        }
      ],
      "freeTalk": {
        "openingEs": "¡Hola! Soy Carlos. Qué gusto conocerte, ¿cómo estás?",
        "openingKo": "안녕! 난 카를로스야. 만나서 반가워, 잘 지내?",
        "missionKo": "자기소개, 스페인어 공부 이야기, 좋아하는 도시를 자연스럽게 나눠 보세요!"
      },
      "vocab": [
        {
          "es": "mucho gusto",
          "ko": "만나서 반가워요",
          "tip": "첫인사 기본"
        },
        {
          "es": "estudiando",
          "ko": "공부하는 중",
          "tip": "Estoy estudiando español"
        },
        {
          "es": "me cuesta",
          "ko": "나에게 어렵다",
          "tip": "me cuesta hablar"
        },
        {
          "es": "me encanta",
          "ko": "정말 마음에 들어",
          "tip": "Me gusta보다 강한 호감"
        }
      ],
      "videoIdRef": "vid-train-ticket"
    },
    {
      "day": 14,
      "id": "day-14",
      "icon": "🎉",
      "title": "취미 & 약속 잡기",
      "theme": "대화 2",
      "goalKo": "취미 말하기, 추천 부탁, 약속 시간 잡기, 작별 인사",
      "patterns": [
        {
          "id": "d14-p1",
          "ko": "운동하고 맛있는 음식 먹는 걸 좋아해.",
          "a1": "Me gusta hacer ejercicio.",
          "a2": "Me gusta hacer ejercicio y comer bien.",
          "b1": "En mi tiempo libre me encanta correr y probar restaurantes nuevos.",
          "alts": [
            "Me gusta correr",
            "Me gusta hacer deporte"
          ],
          "tip": "Me gusta + 동사원형 = ~하는 걸 좋아해"
        },
        {
          "id": "d14-p2",
          "ko": "좋은 식당 추천해 줄 수 있어?",
          "a1": "¿Me recomiendas un lugar?",
          "a2": "¿Me puedes recomendar un buen restaurante?",
          "b1": "Todavía no probé las tapas de aquí, ¿qué sitio me recomiendas?",
          "alts": [
            "¿Qué lugar recomiendas?",
            "¿Un buen restaurante?"
          ],
          "tip": "친구 사이(tú)에는 ¿Me puedes recomendar ~?"
        },
        {
          "id": "d14-p3",
          "ko": "좋아! 몇 시에 만날까?",
          "a1": "¡Vale! ¿A qué hora quedamos?",
          "a2": "¡Genial! ¿A qué hora nos vemos mañana?",
          "b1": "¡Me parece una idea genial! ¿A qué hora y dónde quedamos?",
          "alts": [
            "¿A qué hora nos vemos?",
            "¡Vale, nos vemos!"
          ],
          "tip": "스페인에서 '좋아!'는 ¡Vale!(발레!), '만나다'는 quedar!"
        },
        {
          "id": "d14-p4",
          "ko": "오늘 정말 즐거웠어, 내일 봐!",
          "a1": "¡Hasta mañana!",
          "a2": "Lo pasé muy bien, ¡hasta mañana!",
          "b1": "Me lo pasé genial hablando contigo hoy, ¡nos vemos mañana!",
          "alts": [
            "Nos vemos mañana",
            "Lo pasé genial"
          ],
          "tip": "Lo pasé muy bien = 정말 즐거웠어"
        }
      ],
      "dialogue": [
        {
          "partnerEs": "¿Qué te gusta hacer en tu tiempo libre?",
          "partnerKo": "쉬는 시간엔 뭐 하는 걸 좋아해?",
          "patternIdx": 0
        },
        {
          "partnerEs": "¡A mí también! ¿Has probado las tapas de aquí?",
          "partnerKo": "나도 그래! 여기 타파스 먹어 봤어?",
          "patternIdx": 1
        },
        {
          "partnerEs": "Conozco un bar increíble. ¿Vamos mañana?",
          "partnerKo": "끝내주는 바를 아는데, 내일 같이 갈래?",
          "patternIdx": 2
        },
        {
          "partnerEs": "A las siete en la plaza. ¡Nos vemos!",
          "partnerKo": "광장에서 7시에 보자!",
          "patternIdx": 3
        }
      ],
      "freeTalk": {
        "openingEs": "¡Hola! ¿Qué planes tienes para este fin de semana?",
        "openingKo": "안녕! 이번 주말엔 무슨 계획 있어?",
        "missionKo": "취미, 먹고 싶은 음식, 만날 약속을 친구와 자연스럽게 잡아 보세요!"
      },
      "vocab": [
        {
          "es": "ejercicio",
          "ko": "운동",
          "tip": "hacer ejercicio"
        },
        {
          "es": "recomiendas",
          "ko": "추천해 줄래?",
          "tip": "친구 사이(tú)"
        },
        {
          "es": "quedamos",
          "ko": "만날까?",
          "tip": "¿A qué hora quedamos?"
        },
        {
          "es": "hasta mañana",
          "ko": "내일 봐!",
          "tip": "가장 친근한 작별 인사"
        }
      ],
      "videoIdRef": "vid-roleplay-ali"
    }
  ],
  "videos": [
    {
      "id": "vid-qroo-its-me",
      "videoId": "IclGxyQfV70",
      "title": "스페인어에서는 \"It's Me\"라고 안 해요",
      "channel": "Spanish With Qroo Paul",
      "langTag": "EN 설명",
      "duration": "3:05",
      "level": "초급",
      "summary": "영어 직역 습관을 깨고 원어민처럼 'Soy yo' 등 자연스러운 스페인어 어순과 감각을 잡는 3분 핵심 강의입니다.",
      "levels": [
        "a1",
        "a2"
      ]
    },
    {
      "id": "vid-slow-restaurant",
      "videoId": "trOksNki-QQ",
      "title": "식당에서 자연스럽게 주문하는 초저속 스페인어",
      "channel": "Easy Slow Spanish Conversation",
      "langTag": "초저속 ES",
      "duration": "2:59",
      "level": "입문·초급",
      "summary": "천천히 또박또박 들려주는 식당 주문 실전 표현 모음. Day 3~4 식당 레슨 전에 듣기 좋습니다.",
      "levels": [
        "a1"
      ],
      "segments": [
        {
          "start": 97,
          "end": 104,
          "es": "Por supuesto. Aquí tiene.",
          "ko": "물론이죠. 여기 있습니다."
        },
        {
          "start": 104,
          "end": 108,
          "es": "¿Qué recomienda?",
          "ko": "뭘 추천하세요?"
        },
        {
          "start": 116,
          "end": 126,
          "es": "Me gustaría la sopa para empezar. Y de plato principal.",
          "ko": "시작으로 수프 주세요. 그리고 메인 요리로는…"
        },
        {
          "start": 126,
          "end": 135,
          "es": "El pollo a la parrilla, por favor, con arroz en lugar de papas fritas.",
          "ko": "그릴 치킨 주세요, 감자튀김 대신 밥으로요."
        },
        {
          "start": 135,
          "end": 142,
          "es": "Por supuesto. ¿Quiere algo de beber?",
          "ko": "물론이죠. 마실 것 드릴까요?"
        },
        {
          "start": 142,
          "end": 152,
          "es": "Solo agua, por favor. Natural o con gas.",
          "ko": "물만 주세요. (점원) 일반 물, 탄산수 중에요?"
        },
        {
          "start": 152,
          "end": 160,
          "es": "Agua natural, por favor. Excelente.",
          "ko": "일반 물로 주세요. (점원) 좋습니다."
        }
      ]
    },
    {
      "id": "vid-cognates-1000",
      "videoId": "5YocqSelZjs",
      "title": "영어로 스페인어 단어 1,000개 익히는 12가지 규칙",
      "channel": "Lirica",
      "langTag": "EN 설명",
      "duration": "3:47",
      "level": "초급",
      "summary": "-tion → -ción처럼 이미 아는 영어 단어를 스페인어 어휘로 즉시 바꾸는 규칙을 4분 만에 정리합니다.",
      "levels": [
        "a1",
        "a2",
        "b1"
      ]
    },
    {
      "id": "vid-directions-tutor",
      "videoId": "NI963NCIZJM",
      "title": "스페인어로 길 묻고 방향 말하기 핵심 정리",
      "channel": "The Language Tutor",
      "langTag": "EN 설명",
      "duration": "3:43",
      "level": "초급",
      "summary": "직진·좌회전·우회전·근처 위치 표현을 영어 설명과 함께 깔끔하게 익힐 수 있습니다.",
      "levels": [
        "a1",
        "a2"
      ]
    },
    {
      "id": "vid-train-ticket",
      "videoId": "C84R2VqABRQ",
      "title": "기차표 사기 실전 대화 (느린 속도 & 보통 속도)",
      "channel": "Lingua Stories",
      "langTag": "느림+보통 ES",
      "duration": "2:03",
      "level": "입문·초급",
      "summary": "같은 대화를 먼저 천천히 듣고, 이어서 원어민 정상 속도로 다시 들으며 리스닝 감각을 올립니다.",
      "levels": [
        "a2",
        "b1"
      ],
      "segments": [
        {
          "start": 23,
          "end": 28,
          "es": "Tenemos un tren a las 10 y otro a las 11:30.",
          "ko": "10시 기차랑 11시 30분 기차가 있어요."
        },
        {
          "start": 28,
          "end": 32,
          "es": "Prefiero el de las 10. ¿Es posible comprar ida y vuelta?",
          "ko": "10시 걸로 할게요. 왕복으로 살 수 있나요?"
        },
        {
          "start": 41,
          "end": 44,
          "es": "El de las 5 está bien. ¿Cuánto cuesta todo?",
          "ko": "5시 걸로 좋아요. 전부 얼마예요?"
        },
        {
          "start": 44,
          "end": 50,
          "es": "Son 45 € en total. ¿Va a pagar en efectivo o con tarjeta?",
          "ko": "총 45유로입니다. 현금으로 하시겠어요, 카드로 하시겠어요?"
        },
        {
          "start": 65,
          "end": 67,
          "es": "Buen viaje.",
          "ko": "좋은 여행 되세요."
        }
      ]
    },
    {
      "id": "vid-roleplay-ali",
      "videoId": "7OU9_C1JnFs",
      "title": "초보자 인터랙티브 스페인어 롤플레이 회화",
      "channel": "Español con Ali",
      "langTag": "롤플레이 ES",
      "duration": "3:18",
      "level": "초급",
      "summary": "상대방 질문에 잠시 멈춤 구간에서 직접 소리 내어 대답해 보는 참여형 스페인어 회화 영상입니다.",
      "levels": [
        "a2",
        "b1"
      ],
      "segments": [
        {
          "start": 48,
          "end": 58,
          "es": "Hola, bienvenido al restaurante \"Fajitas\", aquí le dejo el menú.",
          "ko": "안녕하세요, '파히타스' 식당에 오신 걸 환영해요. 메뉴판 여기 있습니다."
        },
        {
          "start": 97,
          "end": 107,
          "es": "Estoy muy bien, cuéntame, ¿qué planes tienes para este fin de semana?",
          "ko": "난 아주 잘 지내. 말해 봐, 이번 주말에 무슨 계획 있어?"
        },
        {
          "start": 107,
          "end": 117,
          "es": "Sí, iré al cine con Sandra, el domingo. ¿Quieres venir? A las cinco y media.",
          "ko": "응, 일요일에 산드라랑 영화 보러 가. 같이 갈래? 5시 반에."
        },
        {
          "start": 138,
          "end": 153,
          "es": "Hola. No te había visto antes por aquí. ¿Cómo te llamas? ¿De dónde eres?",
          "ko": "안녕. 여기서 처음 보네. 이름이 뭐야? 어디서 왔어?"
        }
      ]
    },
    {
      "id": "vid-a1-conversation",
      "videoId": "XS2XKkjrE9U",
      "title": "실생활 A1 스페인어 대화 & 필수 어휘",
      "channel": "Maria and Diego",
      "langTag": "A1 천천히 ES",
      "duration": "3:31",
      "level": "초급",
      "summary": "남녀 두 화자가 천천히 주고받는 일상 대화로 실제 억양과 리듬을 익히기 좋습니다.",
      "levels": [
        "a1",
        "a2"
      ],
      "segments": [
        {
          "start": 16,
          "end": 22,
          "es": "Es muy temprano. Necesito despertar a las 7 de la mañana.",
          "ko": "아주 일러요. 아침 7시에 일어나야 해요."
        },
        {
          "start": 22,
          "end": 27,
          "es": "A las 7. Bueno, eso es temprano. ¿Y cuál es el problema?",
          "ko": "7시. 음, 이르네. 그럼 문제가 뭐야?"
        },
        {
          "start": 34,
          "end": 40,
          "es": "Ah, la alarma. No te preocupes, Diego. Es fácil. Yo te ayudo.",
          "ko": "아, 알람. 걱정 마, 디에고. 쉬워. 내가 도와줄게."
        },
        {
          "start": 52,
          "end": 56,
          "es": "Sí, aquí está. Tengo mi teléfono en mi mano.",
          "ko": "응, 여기 있어. 휴대폰 손에 들고 있어."
        },
        {
          "start": 172,
          "end": 177,
          "es": "Muy bien. Felicidades. Tienes tu alarma para mañana.",
          "ko": "잘했어. 축하해. 내일 알람 맞춰졌어."
        },
        {
          "start": 177,
          "end": 183,
          "es": "Gracias, María. Ahora el teléfono va a sonar a las 7 de la mañana.",
          "ko": "고마워, 마리아. 이제 휴대폰이 아침 7시에 울릴 거야."
        }
      ]
    },
    {
      "id": "vid-greetings-101",
      "videoId": "SoPiuMh6lnQ",
      "title": "스페인어 인사 표현 기본 마스터",
      "channel": "SpanishPod101",
      "langTag": "EN 설명",
      "duration": "2:48",
      "level": "입문",
      "summary": "시간대별 인사와 격식/비격식 인사법을 영어로 친절하게 정리해 주는 3분 워밍업 영상입니다.",
      "levels": [
        "a1"
      ]
    },
    {
      "id": "vid-directions-museo",
      "videoId": "we3NYkz8CMs",
      "title": "박물관 가는 길 묻기 (느린 속도 & 보통 속도)",
      "channel": "Lingua Stories",
      "langTag": "느림+보통 ES",
      "duration": "1:31",
      "level": "입문·초급",
      "summary": "'어떻게 가요?'부터 직진·좌회전·근처 버스 정류장까지, 같은 대화를 천천히 한 번, 보통 속도로 한 번 들려줍니다. 길 묻기 레슨과 짝지어 쓰기 좋아요.",
      "levels": [
        "a1",
        "a2"
      ],
      "segments": [
        {
          "start": 14,
          "end": 18,
          "es": "Disculpe, ¿cómo puedo llegar al museo de arte moderno?",
          "ko": "실례합니다, 현대 미술관에 어떻게 가나요?"
        },
        {
          "start": 18,
          "end": 23,
          "es": "Es fácil. Camine todo recto hasta la plaza. Hasta la plaza principal.",
          "ko": "쉬워요. 광장까지 쭉 직진하세요. 중앙 광장까지요."
        },
        {
          "start": 23,
          "end": 30,
          "es": "Sí, allí. Luego gira a la izquierda y verá al museo frente a usted. ¿Está lejos?",
          "ko": "네, 거기요. 그다음 왼쪽으로 돌면 바로 앞에 박물관이 보여요. 멀어요?"
        },
        {
          "start": 30,
          "end": 32,
          "es": "No, son solo 10 minutos andando.",
          "ko": "아니요, 걸어서 10분밖에 안 걸려요."
        },
        {
          "start": 32,
          "end": 41,
          "es": "Perfecto, gracias. ¿Hay una parada de autobús cerca? Sí, justo detrás de esa cafetería.",
          "ko": "좋아요, 고마워요. 근처에 버스 정류장 있어요? 네, 저 카페 바로 뒤에요."
        },
        {
          "start": 41,
          "end": 46,
          "es": "Muchas gracias. De nada. Disfrute su visita.",
          "ko": "정말 고마워요. 천만에요. 즐거운 관람 되세요."
        }
      ]
    },
    {
      "id": "vid-pharmacy-spain",
      "videoId": "WLYBkPu-Se4",
      "title": "스페인 약국에서 감기 증상 말하기",
      "channel": "Lingua Stories",
      "langTag": "보통 속도 ES",
      "duration": "1:51",
      "level": "초중급",
      "summary": "코 막힘·목 통증·두통 같은 증상을 설명하고, 약 추천과 계산까지 이어지는 약국 실전 대화입니다. 약국 레슨 전후에 듣기 좋아요.",
      "levels": [
        "a2",
        "b1"
      ],
      "segments": [
        {
          "start": 0,
          "end": 4,
          "es": "Buenos días. Buenos días. ¿En qué puedo ayudarla?",
          "ko": "안녕하세요. 안녕하세요. 무엇을 도와드릴까요?"
        },
        {
          "start": 17,
          "end": 22,
          "es": "Tengo la nariz tapada, me duele un poco la garganta y también me duele la cabeza.",
          "ko": "코가 막히고, 목이 좀 아프고, 머리도 아파요."
        },
        {
          "start": 22,
          "end": 25,
          "es": "Entiendo. ¿Desde cuándo tiene estos síntomas?",
          "ko": "알겠습니다. 언제부터 이런 증상이 있었어요?"
        },
        {
          "start": 83,
          "end": 86,
          "es": "Muy bien. Recuerde beber mucha agua y descansar.",
          "ko": "좋아요. 물 많이 드시고 푹 쉬세요."
        },
        {
          "start": 109,
          "end": 111,
          "es": "Muchas gracias. Hasta luego.",
          "ko": "정말 고마워요. 안녕히 계세요."
        }
      ]
    },
    {
      "id": "vid-hotel-nati",
      "videoId": "lJIhsADxO84",
      "title": "호텔 체크인부터 체크아웃까지 실전 대화",
      "channel": "Learn Spanish with Nati",
      "langTag": "보통 속도 ES",
      "duration": "4:46",
      "level": "중급",
      "summary": "체크인, 시설 문의, 투어 예약, 고장 신고, 체크아웃까지 호텔에서 쓰는 표현을 한 번에 들을 수 있어요. 호텔 레슨(Day 9~10)과 짝지어 쓰기 좋아요.",
      "levels": [
        "b1"
      ],
      "segments": [
        {
          "start": 50,
          "end": 55,
          "es": "Muy bien. ¿El hotel tiene gimnasio? Sí, el gimnasio está en la segunda planta.",
          "ko": "좋아요. 호텔에 헬스장 있어요? 네, 헬스장은 3층(스페인식 2층)에 있어요."
        },
        {
          "start": 126,
          "end": 131,
          "es": "Hola, buenos días. Buenos días, señor Ramírez. ¿Cómo está? Muy bien, gracias.",
          "ko": "안녕하세요. 안녕하세요, 라미레스 씨. 잘 지내세요? 아주 잘 지내요, 고마워요."
        },
        {
          "start": 131,
          "end": 135,
          "es": "Quería preguntarle si el hotel organiza excursiones por la ciudad. Sí, claro.",
          "ko": "호텔에서 시내 투어를 운영하는지 여쭤보고 싶었어요. 네, 물론이죠."
        }
      ]
    }
  ],
  "offlineFreeTalkReplies": [
    {"es": "¡Muy bien! ¿Qué te gusta hacer por la tarde?", "ko": "아주 좋아!|오후에는 뭐 하는 걸 좋아해?"},
    {"es": "¡Qué interesante! ¿Prefieres estar en casa o salir?", "ko": "흥미롭네!|집에 있는 게 좋아, 나가는 게 좋아?"},
    {"es": "Entiendo. ¿Con quién hablas mucho, con tu familia o con tus amigos?", "ko": "그렇구나.|가족과 친구 중 누구와 말을 많이 해?"},
    {"es": "¡Genial! Yo desayuno pan con tomate. ¿Qué desayunas tú?", "ko": "멋지다! 나는 아침에 토마토 빵을 먹어.|너는 아침에 뭐 먹어?"},
    {"es": "¡Qué bien! ¿Qué música te gusta, tranquila o alegre?", "ko": "좋네!|잔잔한 음악과 신나는 음악 중 뭐가 좋아?"},
    {"es": "A mí también me gusta. ¿Qué haces los fines de semana?", "ko": "나도 좋아해.|주말에는 뭐 해?"},
    {"es": "¡Anda! ¿Qué tiempo hace hoy, frío o calor?", "ko": "그래?|오늘 날씨는 추워, 더워?"},
    {"es": "Muy bien. ¿Qué ciudad quieres visitar en España?", "ko": "아주 좋아.|스페인에서 어느 도시에 가 보고 싶어?"},
    {"es": "¡Me encanta! ¿Qué comida te gusta más, la carne, el pescado o la verdura?", "ko": "정말 좋다!|고기, 생선, 채소 중 뭐가 제일 좋아?"},
    {"es": "Claro. ¿Cómo es tu mejor amigo o amiga?", "ko": "물론이지.|제일 친한 친구는 어떤 사람이야?"},
    {"es": "¡Qué divertido! ¿Qué haces antes de dormir?", "ko": "재미있다!|자기 전에는 뭐 해?"},
    {"es": "Ya veo. ¿Qué vas a hacer mañana?", "ko": "그렇구나.|내일은 뭐 할 거야?"}
  ]
};
