/* 단원별 긴 읽기 지문과 새 문장 (직접 작성). 해석과 문제는 영어.
   text: [스페인어, 영어] 문장들 · qs: 문제 4개, options의 첫 번째가 정답 · gap: [빈칸이 될 낱말(지문에 한 번만 나옴), 오답, 오답]
   more: 같은 상황의 새 문장 6개 — 단어·듣기·쓰기 레슨에 쓴다. 새 묶음의 지문은 packs.js 안의 "story"에 적는다 */
window.HABLA_DATA.stories = {
  "b01": {
    title: "A new café",
    text: [
      ["Es lunes por la mañana.","It's Monday morning."],
      ["Lucía entra en un café nuevo.","Lucía goes into a new café."],
      ["—¡Buenos días! —dice el camarero.","\"Good morning!\" says the waiter."],
      ["—¡Hola! ¿Qué tal? —dice Lucía.","\"Hi! How's it going?\" says Lucía."],
      ["—Bien, gracias. ¿Un café?","\"I'm well, thank you. A coffee?\""],
      ["—Sí, por favor. Con leche.","\"Yes, please. With milk.\""],
      ["El café está muy bueno y Lucía está contenta.","The coffee is very good and Lucía is happy."],
      ["Después mira el reloj: ¡son las nueve!","Then she looks at the clock: it's nine!"],
      ["—¡Adiós, hasta mañana! —dice Lucía.","\"Bye, see you tomorrow!\" says Lucía."],
      ["—¡Hasta mañana! —dice el camarero.","\"See you tomorrow!\" says the waiter."]
    ],
    qs: [
      {"q":"When does the story happen?","options":["Monday morning","Monday evening","Sunday morning"]},
      {"q":"What does Lucía order?","options":["Coffee with milk","Tea with milk","Black coffee"]},
      {"q":"Why does she probably leave?","options":["She sees what time it is","She doesn't like the coffee","The café is closing"]},
      {"q":"What will Lucía probably do tomorrow?","options":["Come back to the café","Stay at home","Look for another café"]}
    ],
    gap: ["reloj","café","pan"],
    more: [["Buenas tardes, señora.","Good afternoon, madam."],["Muy bien, ¿y tú?","Very well, and you?"],["Un té, por favor.","A tea, please."],["No, gracias.","No, thank you."],["Hola, buenas noches.","Hello, good evening."],["¡Hasta el lunes!","See you on Monday!"]]
  },
  "b02": {
    title: "The Spanish class",
    text: [
      ["Hoy es el primer día de clase.","Today is the first day of class."],
      ["Hay ocho estudiantes y una profesora.","There are eight students and a teacher."],
      ["—Hola, me llamo Marta. Soy la profesora.","\"Hello, my name is Marta. I'm the teacher.\""],
      ["—¿Y tú? ¿Cómo te llamas?","\"And you? What's your name?\""],
      ["—Me llamo Minsu. Soy de Corea.","\"My name is Minsu. I'm from Korea.\""],
      ["—¡Mucho gusto, Minsu!","\"Nice to meet you, Minsu!\""],
      ["A su lado hay una chica con un libro rojo.","Next to him there is a girl with a red book."],
      ["—Yo soy Ana. Soy de Brasil.","\"I'm Ana. I'm from Brazil.\""],
      ["Minsu y Ana hablan un poco en español.","Minsu and Ana speak a little in Spanish."],
      ["Al final de la clase, ya son amigos.","By the end of the class, they're already friends."]
    ],
    qs: [
      {"q":"Who is Marta?","options":["The teacher","A student from Brazil","Minsu's sister"]},
      {"q":"Where is Ana from?","options":["Brazil","Spain","Korea"]},
      {"q":"What does Ana have?","options":["A red book","A red bag","A dictionary"]},
      {"q":"\"A su lado\" means…","options":["next to him","in front of him","far from him"]}
    ],
    gap: ["primer","último","mejor"],
    more: [["Mi nombre es Laura.","My name is Laura."],["¿Eres de España?","Are you from Spain?"],["Él es mi amigo Pablo.","He is my friend Pablo."],["Somos de Seúl.","We are from Seoul."],["¿Cómo se llama ella?","What's her name?"],["Encantado, soy Diego.","Pleased to meet you, I'm Diego."]]
  },
  "b03": {
    title: "Tickets for the concert",
    text: [
      ["Es sábado y hay un concierto en el centro.","It's Saturday and there's a concert in the centre."],
      ["Elena quiere ir con dos amigos.","Elena wants to go with two friends."],
      ["—Hola, ¿cuántos sois? —pregunta el hombre.","\"Hello, how many of you are there?\" asks the man."],
      ["—Somos tres. Tres entradas, por favor.","\"There are three of us. Three tickets, please.\""],
      ["—¿Cuántos años tenéis?","\"How old are you?\""],
      ["—Yo tengo treinta años. Ellos tienen veinte.","\"I'm thirty. They are twenty.\""],
      ["—Con menos de veinticinco años es más barato.","\"It's cheaper if you're under twenty-five.\""],
      ["Elena paga doce euros y sus amigos, seis.","Elena pays twelve euros and her friends pay six."],
      ["—Vuestra puerta es la número cinco.","\"Your door is number five.\""],
      ["Los tres entran y buscan un buen sitio.","The three of them go in and look for a good spot."]
    ],
    qs: [
      {"q":"How many people are going in?","options":["Three","Two","Five"]},
      {"q":"Why do Elena's friends pay less?","options":["They are under twenty-five","They arrive early","They buy more tickets"]},
      {"q":"How old is Elena?","options":["Thirty","Twenty","Twenty-five"]},
      {"q":"Which door do they use?","options":["Number five","Number three","Number six"]}
    ],
    gap: ["barato","caro","largo"],
    more: [["Tengo veinte años.","I'm twenty years old."],["Mi hermana tiene seis años.","My sister is six years old."],["Hay cuatro sillas.","There are four chairs."],["Uno, dos y tres.","One, two and three."],["Son diez euros.","That's ten euros."],["Quiero dos entradas.","I want two tickets."]]
  },
  "b04": {
    title: "Lunch in the park",
    text: [
      ["Son las dos y Pablo tiene hambre.","It's two o'clock and Pablo is hungry."],
      ["Está en el parque con su hermana Carla.","He's in the park with his sister Carla."],
      ["—¿Qué quieres comer? —pregunta Carla.","\"What do you want to eat?\" asks Carla."],
      ["—Quiero pan con queso, por favor.","\"I want bread with cheese, please.\""],
      ["Carla abre la bolsa. No hay pan.","Carla opens the bag. There's no bread."],
      ["—Hay dos manzanas y una botella de agua.","\"There are two apples and a bottle of water.\""],
      ["Pablo come una manzana.","Pablo eats an apple."],
      ["—¡Está muy buena! Pero tengo más hambre.","\"It's very good! But I'm still hungry.\""],
      ["Carla ríe.","Carla laughs."],
      ["—Vamos a casa. Hoy hay arroz con pescado.","\"Let's go home. There's rice with fish today.\""]
    ],
    qs: [
      {"q":"What does Pablo want first?","options":["Bread with cheese","Rice with fish","An apple"]},
      {"q":"What is NOT in the bag?","options":["Bread","Water","Apples"]},
      {"q":"How does Pablo feel after the apple?","options":["Still hungry","Full","Ill"]},
      {"q":"What will they probably do next?","options":["Eat at home","Buy bread","Sleep in the park"]}
    ],
    gap: ["botella","taza","mesa"],
    more: [["Quiero pan, por favor.","I want bread, please."],["No quiero leche.","I don't want milk."],["Tengo mucha sed.","I'm very thirsty."],["El arroz está muy bueno.","The rice is very good."],["¿Quieres un poco de agua?","Do you want some water?"],["Mi padre come pescado.","My father eats fish."]]
  },
  "b05": {
    title: "A family photo",
    text: [
      ["En la mesa de Sofía hay una foto.","On Sofía's table there is a photo."],
      ["—¿Quién es? —pregunta su amigo Luis.","\"Who is it?\" asks her friend Luis."],
      ["—Esta es mi madre. Es profesora.","\"This is my mother. She's a teacher.\""],
      ["—¿Y el hombre alto?","\"And the tall man?\""],
      ["—Es mi padre. Es médico y trabaja mucho.","\"He's my father. He's a doctor and works a lot.\""],
      ["—El niño del gato es mi hermano Hugo.","\"The boy with the cat is my brother Hugo.\""],
      ["—¿Y la señora de las gafas?","\"And the lady with the glasses?\""],
      ["—Es mi abuela. ¡Tiene noventa años!","\"She's my grandmother. She's ninety!\""],
      ["Mi familia es pequeña, pero muy alegre.","My family is small, but very cheerful."],
      ["Luis sonríe. Su familia es muy grande: tiene seis hermanos.","Luis smiles. His family is very big: he has six brothers and sisters."]
    ],
    qs: [
      {"q":"What does Sofía's mother do?","options":["She's a teacher","She's a doctor","She's a writer"]},
      {"q":"Who has the cat?","options":["Hugo","The grandmother","Luis"]},
      {"q":"How are the two families different?","options":["Luis's family is bigger","Sofía's family is bigger","They live in different countries"]},
      {"q":"What do we learn about the grandmother?","options":["She is ninety and wears glasses","She is tall and works a lot","She has six children"]}
    ],
    gap: ["gafas","manos","flores"],
    more: [["Mi hermano es alto.","My brother is tall."],["Tengo dos hijas.","I have two daughters."],["Mi abuela se llama Rosa.","My grandmother is called Rosa."],["¿Es tu hermana?","Is she your sister?"],["No tengo hermanos.","I don't have brothers or sisters."],["Mi madre está en casa.","My mother is at home."]]
  },
  "b06": {
    title: "Where are the keys?",
    text: [
      ["Son las ocho y Mario no encuentra las llaves.","It's eight o'clock and Mario can't find the keys."],
      ["—¿Dónde están mis llaves? —pregunta.","\"Where are my keys?\" he asks."],
      ["Mira en la mesa, pero no están.","He looks on the table, but they aren't there."],
      ["Mira en la cama: hay un libro y un gato.","He looks on the bed: there's a book and a cat."],
      ["La casa es grande y tiene muchas puertas.","The house is big and has many doors."],
      ["—No tengo las llaves. ¡No puedo salir!","\"I don't have the keys. I can't go out!\""],
      ["Su mujer está en la cocina.","His wife is in the kitchen."],
      ["—Mario, ¿qué hay debajo del gato?","\"Mario, what's under the cat?\""],
      ["Mario vuelve a la habitación y mira.","Mario goes back to the bedroom and looks."],
      ["¡Las llaves están ahí! El gato no está contento.","The keys are there! The cat isn't happy."]
    ],
    qs: [
      {"q":"What is Mario's problem?","options":["He can't find his keys","He can't find the cat","He can't open a window"]},
      {"q":"Where are the keys?","options":["Under the cat","On the table","In the kitchen"]},
      {"q":"Who gives Mario the idea?","options":["His wife","His son","A neighbour"]},
      {"q":"Why is the cat unhappy?","options":["It had to move","It is hungry","It can't go out"]}
    ],
    gap: ["cocina","escuela","tienda"],
    more: [["El móvil está en la cama.","The phone is on the bed."],["¿Dónde está la puerta?","Where is the door?"],["La silla es pequeña.","The chair is small."],["Mi casa tiene tres camas.","My house has three beds."],["No está en la mesa.","It's not on the table."],["Tengo una casa nueva.","I have a new house."]]
  },
  "b07": {
    title: "A free afternoon",
    text: [
      ["Es domingo y llueve mucho.","It's Sunday and it's raining a lot."],
      ["Irene y Marcos están en casa.","Irene and Marcos are at home."],
      ["—¿Vemos el partido? —pregunta Marcos.","\"Shall we watch the match?\" asks Marcos."],
      ["—No, no me gusta el fútbol.","\"No, I don't like football.\""],
      ["—¿Qué te gusta?","\"What do you like?\""],
      ["—Me gusta la música. ¡Y me gusta bailar!","\"I like music. And I like dancing!\""],
      ["—A mí también, pero bailo muy mal.","\"Me too, but I dance very badly.\""],
      ["Irene pone una canción y mueve la mesa.","Irene puts a song on and moves the table."],
      ["Los dos bailan durante una hora.","They both dance for an hour."],
      ["El gato los mira desde la ventana. ¡Le encanta la fiesta!","The cat watches them from the window. It loves the party!"]
    ],
    qs: [
      {"q":"Why are they at home?","options":["It's raining","They are ill","They have to work"]},
      {"q":"What doesn't Irene like?","options":["Football","Music","Dancing"]},
      {"q":"What does Marcos say about himself?","options":["He dances badly","He hates music","He plays football well"]},
      {"q":"Why does Irene move the table?","options":["To have space to dance","To see the match","To look for the cat"]}
    ],
    gap: ["canción","película","carta"],
    more: [["Me gustan los perros.","I like dogs."],["No me gusta leer.","I don't like reading."],["Me encanta esta película.","I love this film."],["¿Te gusta el libro?","Do you like the book?"],["Me gusta mucho el café.","I like coffee a lot."],["A Ana le gusta cantar.","Ana likes singing."]]
  },
  "b08": {
    title: "What day is it?",
    text: [
      ["Suena el teléfono. Raúl abre un ojo.","The phone rings. Raúl opens one eye."],
      ["—¿Qué hora es? —pregunta.","\"What time is it?\" he asks."],
      ["Son las nueve. ¡Es muy tarde!","It's nine. It's very late!"],
      ["Raúl salta de la cama y busca su camisa.","Raúl jumps out of bed and looks for his shirt."],
      ["No toma café. No come nada.","He doesn't have coffee. He doesn't eat anything."],
      ["En la calle no hay coches ni gente. ¡Qué raro!","In the street there are no cars or people. How strange!"],
      ["Llega a la oficina, pero la puerta está cerrada.","He gets to the office, but the door is closed."],
      ["Llama a su amiga Eva.","He calls his friend Eva."],
      ["—Eva, ¿qué día es hoy?","\"Eva, what day is it today?\""],
      ["—Hoy es domingo, Raúl. ¡Mañana es lunes!","\"Today is Sunday, Raúl. Tomorrow is Monday!\""]
    ],
    qs: [
      {"q":"Why does Raúl hurry?","options":["He thinks he is late for work","He wants to see Eva","He is very hungry"]},
      {"q":"What does he notice in the street?","options":["It is empty","It is noisy","It is raining"]},
      {"q":"What day is it really?","options":["Sunday","Monday","Saturday"]},
      {"q":"What does he do first after waking?","options":["He asks the time","He drinks coffee","He calls Eva"]}
    ],
    gap: ["cerrada","abierta","sucia"],
    more: [["Es la una.","It's one o'clock."],["Mañana es sábado.","Tomorrow is Saturday."],["Hoy no es lunes.","Today isn't Monday."],["Trabajo por la noche.","I work at night."],["Son las cinco de la tarde.","It's five in the afternoon."],["¿A qué hora comes?","What time do you eat?"]]
  },
  "b09": {
    title: "The wrong bus",
    text: [
      ["Clara va a la escuela en autobús.","Clara goes to school by bus."],
      ["La escuela está cerca: son diez minutos.","The school is near: it's ten minutes."],
      ["Hoy lee un libro muy interesante y no mira la calle.","Today she's reading a very interesting book and doesn't look at the street."],
      ["Después de media hora, mira por la ventana.","After half an hour, she looks out of the window."],
      ["¡No ve la escuela! Ve el mar.","She doesn't see the school! She sees the sea."],
      ["—Perdón, ¿adónde va este autobús?","\"Excuse me, where does this bus go?\""],
      ["—A la playa —dice una señora.","\"To the beach,\" says a lady."],
      ["—¿Tú también vas a la escuela? —pregunta un chico.","\"Are you going to school too?\" asks a boy."],
      ["Es Dani, de su clase. ¡Él también está en el autobús!","It's Dani, from her class. He's on the bus too!"],
      ["—Vamos juntos —dice Clara, y toman otro autobús.","\"Let's go together,\" says Clara, and they take another bus."]
    ],
    qs: [
      {"q":"How long is the normal trip to school?","options":["Ten minutes","Half an hour","An hour"]},
      {"q":"Why doesn't Clara notice the mistake?","options":["She is reading","She is sleeping","She is talking to Dani"]},
      {"q":"Where does the bus go?","options":["To the beach","To the city centre","To the park"]},
      {"q":"Who is Dani?","options":["A classmate","Her brother","The driver"]}
    ],
    gap: ["playa","montaña","estación"],
    more: [["Voy al parque con mi perro.","I'm going to the park with my dog."],["La tienda está lejos.","The shop is far away."],["¿Vas en coche?","Are you going by car?"],["Vamos a la ciudad.","We're going to the city."],["Mi casa está cerca del parque.","My house is near the park."],["Hoy voy a la escuela.","Today I'm going to school."]]
  },
  "b10": {
    title: "Two different days",
    text: [
      ["Teo y Nora viven en la misma casa, pero su día es muy diferente.","Teo and Nora live in the same house, but their day is very different."],
      ["Teo trabaja en un hospital por la noche.","Teo works in a hospital at night."],
      ["Nora estudia español por la mañana.","Nora studies Spanish in the morning."],
      ["A las ocho, Nora bebe café en la cocina.","At eight, Nora drinks coffee in the kitchen."],
      ["A las ocho, Teo llega a casa muy cansado.","At eight, Teo gets home very tired."],
      ["Para ella es el desayuno; para él es la cena.","For her it's breakfast; for him it's dinner."],
      ["Comen juntos y hablan media hora.","They eat together and talk for half an hour."],
      ["Después Nora sale y Teo duerme.","Then Nora goes out and Teo sleeps."],
      ["Por la noche, Nora lee en la cama y Teo se va.","At night, Nora reads in bed and Teo leaves."],
      ["Los domingos no trabajan y comen juntos dos veces.","On Sundays they don't work and they eat together twice."]
    ],
    qs: [
      {"q":"Where does Teo work?","options":["In a hospital","In a school","In a café"]},
      {"q":"What is special about eight in the morning?","options":["It's breakfast for Nora and dinner for Teo","They both leave home","They both wake up"]},
      {"q":"What does Teo do after eating?","options":["He sleeps","He studies","He goes to work"]},
      {"q":"How are Sundays different?","options":["They eat together twice","Teo works at night","Nora studies Spanish"]}
    ],
    gap: ["hospital","parque","banco"],
    more: [["Como pan por la mañana.","I eat bread in the morning."],["Trabajo en Seúl.","I work in Seoul."],["¿Lees libros en español?","Do you read books in Spanish?"],["No bebo café por la noche.","I don't drink coffee at night."],["Mi hermano estudia mucho.","My brother studies a lot."],["Quiero dormir un poco.","I want to sleep a little."]]
  },
  "b11": {
    title: "A cup of soup",
    text: [
      ["Hace mucho frío y Julia vuelve del trabajo.","It's very cold and Julia comes back from work."],
      ["Está cansada y un poco triste.","She's tired and a little sad."],
      ["—¿Cómo estás? —pregunta su vecino Tomás.","\"How are you?\" asks her neighbour Tomás."],
      ["—Estoy mal. Tengo frío y me duele la cabeza.","\"I'm not well. I'm cold and my head hurts.\""],
      ["—¿Estás enferma?","\"Are you ill?\""],
      ["—No sé. Quiero dormir.","\"I don't know. I want to sleep.\""],
      ["Una hora después, alguien llama a la puerta.","An hour later, someone knocks at the door."],
      ["Es Tomás, con una sopa muy caliente.","It's Tomás, with a very hot soup."],
      ["Julia come la sopa y ya no tiene frío.","Julia eats the soup and isn't cold any more."],
      ["—Ahora estoy feliz. ¡Gracias, Tomás!","\"Now I'm happy. Thank you, Tomás!\""]
    ],
    qs: [
      {"q":"How does Julia feel at first?","options":["Tired and a little sad","Happy and warm","Hungry and angry"]},
      {"q":"Who is Tomás?","options":["Her neighbour","Her brother","Her doctor"]},
      {"q":"What does he bring?","options":["Hot soup","Medicine","A blanket"]},
      {"q":"What changes at the end?","options":["She feels warm and happy","She goes to hospital","She goes back to work"]}
    ],
    gap: ["puerta","mesa","cama"],
    more: [["Estoy muy cansada hoy.","I'm very tired today."],["Mi amigo está enfermo.","My friend is ill."],["Hoy tengo mucho calor.","I'm very hot today."],["¿Por qué estás triste?","Why are you sad?"],["Estamos bien, gracias.","We're well, thank you."],["No tengo frío.","I'm not cold."]]
  },
  "b12": {
    title: "Lost words",
    text: [
      ["Ken está en un mercado de Sevilla.","Ken is in a market in Seville."],
      ["Habla un poco de español, pero no mucho.","He speaks a little Spanish, but not much."],
      ["Ve una fruta verde y muy rara.","He sees a green and very strange fruit."],
      ["—Perdón, ¿qué es esto? —pregunta.","\"Excuse me, what is this?\" he asks."],
      ["La vendedora habla muy, muy rápido.","The seller speaks very, very fast."],
      ["—No entiendo. Habla despacio, por favor.","\"I don't understand. Speak slowly, please.\""],
      ["La mujer sonríe: —Es una chi-ri-mo-ya. Es dulce.","The woman smiles: \"It's a che-ri-mo-ya. It's sweet.\""],
      ["Corta un poco y Ken la prueba.","She cuts a piece and Ken tries it."],
      ["—¡Está muy buena! Quiero tres, por favor.","\"It's very good! I want three, please.\""],
      ["Ahora Ken conoce una palabra nueva.","Now Ken knows a new word."]
    ],
    qs: [
      {"q":"Why doesn't Ken understand at first?","options":["She speaks too fast","It is too noisy","She speaks English"]},
      {"q":"What is the fruit like?","options":["Green outside and sweet","Red and sour","Small and salty"]},
      {"q":"How does the woman help him?","options":["She says the word slowly","She writes the word","She calls a friend"]},
      {"q":"What does Ken learn?","options":["The name of a fruit","The price of bread","The way to the market"]}
    ],
    gap: ["mercado","museo","hotel"],
    more: [["¿Cuándo es la fiesta?","When is the party?"],["¿Quién es ella?","Who is she?"],["No sé, perdón.","I don't know, sorry."],["¿Qué es \"llave\"?","What is \"llave\"?"],["Entiendo un poco.","I understand a little."],["¿Cómo se dice esto?","How do you say this?"]]
  },
  "d1": {
    title: "The new barista",
    text: [
      ["Es el primer día de trabajo de Nico en la cafetería.","It's Nico's first day at work in the café."],
      ["A las ocho entra una mujer con mucha prisa.","At eight a woman comes in, in a great hurry."],
      ["—Hola, un café con leche, por favor.","\"Hello, a coffee with milk, please.\""],
      ["—¿Caliente o con hielo? —pregunta Nico.","\"Hot or with ice?\" asks Nico."],
      ["—Con hielo, por favor. Y sin azúcar.","\"With ice, please. And no sugar.\""],
      ["Nico está nervioso y pone tres cucharadas de azúcar.","Nico is nervous and puts in three spoonfuls of sugar."],
      ["La mujer lo prueba y cierra los ojos.","The woman tastes it and closes her eyes."],
      ["—Uf, ¡esto es un postre!","\"Phew, this is a dessert!\""],
      ["—¡Perdón! Es mi primer día. Le hago otro ahora mismo.","\"Sorry! It's my first day. I'll make you another right now.\""],
      ["El segundo café está perfecto.","The second coffee is perfect."],
      ["—¿Puedo pagar con tarjeta?","\"Can I pay by card?\""],
      ["—Hoy invita la casa —dice Nico—. ¡Pero vuelva mañana!","\"It's on the house today,\" says Nico. \"But come back tomorrow!\""]
    ],
    qs: [
      {"q":"How does the woman want her coffee?","options":["With ice and no sugar","Hot and very sweet","Hot, with no milk"]},
      {"q":"Why does she say it's a dessert?","options":["It is far too sweet","It has ice cream","It comes with cake"]},
      {"q":"\"Hoy invita la casa\" means…","options":["She doesn't have to pay","She is invited to Nico's home","The café is closing"]},
      {"q":"Why does Nico make a mistake?","options":["He is nervous on his first day","He doesn't hear her","He has no sugar"]}
    ],
    gap: ["prisa","sed","suerte"],
    more: [["¿Me pone un té con limón?","Can I have a tea with lemon?"],["La leche fría, por favor.","Cold milk, please."],["¿Tienen leche de avena?","Do you have oat milk?"],["Un café solo, por favor.","A black coffee, please."],["¿Cuánto es todo?","How much is everything?"],["Me siento en la terraza.","I'll sit outside on the terrace."]]
  },
  "d2": {
    title: "Working from the café",
    text: [
      ["Marina trabaja con su ordenador y busca un lugar tranquilo.","Marina works on her computer and is looking for a quiet place."],
      ["Entra en una cafetería pequeña cerca del parque.","She goes into a small café near the park."],
      ["—Un té, por favor. Y un croissant también.","\"A tea, please. And a croissant too.\""],
      ["—¿Es para aquí o para llevar?","\"Is it for here or to take away?\""],
      ["—Para aquí. ¿Cuál es la clave del wifi?","\"For here. What's the wifi password?\""],
      ["—Es muy fácil: \"habla con tu vecino\".","\"It's very easy: 'talk to your neighbour'.\""],
      ["Marina escribe la clave, pero no funciona.","Marina types the password, but it doesn't work."],
      ["El camarero se ríe.","The waiter laughs."],
      ["—No es una clave. Aquí no tenemos wifi.","\"It isn't a password. We don't have wifi here.\""],
      ["Marina cierra el ordenador y mira a su lado.","Marina closes the computer and looks beside her."],
      ["Una chica dibuja la calle en un cuaderno. Empiezan a hablar.","A girl is drawing the street in a notebook. They start talking."],
      ["Dos horas después, Marina no ha trabajado nada, pero tiene una amiga nueva.","Two hours later, Marina hasn't done any work, but she has a new friend."]
    ],
    qs: [
      {"q":"Why does Marina go into the café?","options":["To work in a quiet place","To meet a friend","To draw the street"]},
      {"q":"Why doesn't the \"password\" work?","options":["There is no wifi in the café","She types it wrong","It is too long"]},
      {"q":"What does the café want people to do?","options":["Talk to each other","Leave quickly","Buy more food"]},
      {"q":"What does Marina have at the end?","options":["A new friend","A finished job","A new notebook"]}
    ],
    gap: ["tranquilo","caro","oscuro"],
    more: [["¿Puedo sentarme aquí?","Can I sit here?"],["El wifi no funciona.","The wifi isn't working."],["Dos cafés para llevar.","Two coffees to take away."],["¿Hay un enchufe cerca?","Is there a socket nearby?"],["¿A qué hora cierran?","What time do you close?"],["El pan está recién hecho.","The bread is freshly made."]]
  },
  "d3": {
    title: "The table by the window",
    text: [
      ["Es viernes por la noche y el restaurante está lleno.","It's Friday night and the restaurant is full."],
      ["Rosa y Andrés entran sin reserva.","Rosa and Andrés come in without a booking."],
      ["—¿Hay mesa para dos? —pregunta Rosa.","\"Is there a table for two?\" asks Rosa."],
      ["—Solo tengo una, al lado de la cocina. Hace un poco de calor.","\"I only have one, next to the kitchen. It's a bit hot.\""],
      ["—No importa, tenemos mucha hambre.","\"It doesn't matter, we're very hungry.\""],
      ["—La carta, por favor. ¿Qué me recomienda?","\"The menu, please. What do you recommend?\""],
      ["—El pescado. Es de esta mañana.","\"The fish. It's from this morning.\""],
      ["Desde su mesa ven al cocinero. Canta mientras trabaja.","From their table they can see the cook. He sings while he works."],
      ["De repente sale y les da dos platos pequeños.","Suddenly he comes out and gives them two small plates."],
      ["—Es una receta nueva. ¿Me dicen qué les parece?","\"It's a new recipe. Will you tell me what you think?\""],
      ["Está increíble. Rosa pide más y Andrés pide la receta.","It's amazing. Rosa asks for more and Andrés asks for the recipe."],
      ["La peor mesa del restaurante es, esa noche, la mejor.","The worst table in the restaurant is, that night, the best one."]
    ],
    qs: [
      {"q":"Why do they get that table?","options":["It is the only free one","They asked for it","It is the cheapest"]},
      {"q":"What is the problem with the table?","options":["It is hot there","It is too small","It is noisy outside"]},
      {"q":"What does the cook want from them?","options":["Their opinion","Their help in the kitchen","Money for the dish"]},
      {"q":"Why is it the best table in the end?","options":["They try something special","They see the sea","They don't pay"]}
    ],
    gap: ["cocinero","taxista","médico"],
    more: [["Tenemos una reserva a las nueve.","We have a booking at nine."],["¿Nos trae más pan?","Can you bring us more bread?"],["De primero, la sopa.","The soup as a starter."],["¿Lleva carne este plato?","Does this dish have meat?"],["Una mesa fuera, por favor.","A table outside, please."],["¿Qué hay de postre?","What is there for dessert?"]]
  },
  "d4": {
    title: "The wrong bill",
    text: [
      ["Cuatro compañeros de trabajo cenan juntos.","Four colleagues are having dinner together."],
      ["Inés dice al camarero: —Tengo alergia a los cacahuetes.","Inés tells the waiter: \"I'm allergic to peanuts.\""],
      ["—No se preocupe, este plato no lleva.","\"Don't worry, this dish doesn't have any.\""],
      ["La comida está muy rica y todos hablan y ríen.","The food is delicious and everyone talks and laughs."],
      ["—La cuenta, por favor. Por separado —dice Óscar.","\"The bill, please. Separately,\" says Óscar."],
      ["El camarero vuelve con un papel muy largo.","The waiter comes back with a very long piece of paper."],
      ["—¡Trescientos euros! —grita Óscar—. ¿Qué hemos comido?","\"Three hundred euros!\" shouts Óscar. \"What did we eat?\""],
      ["Inés lee el papel despacio: dos langostas y tres botellas de champán.","Inés reads the paper slowly: two lobsters and three bottles of champagne."],
      ["En la mesa de al lado, una familia celebra una boda.","At the next table, a family is celebrating a wedding."],
      ["—Creo que esta cuenta es de ellos —dice Inés.","\"I think this bill is theirs,\" says Inés."],
      ["El camarero se pone rojo y trae la cuenta correcta: sesenta euros.","The waiter goes red and brings the right bill: sixty euros."],
      ["—¡Qué barato! —dice Óscar—. Hoy pago yo.","\"How cheap!\" says Óscar. \"I'm paying today.\""]
    ],
    qs: [
      {"q":"What does Inés warn the waiter about?","options":["An allergy","The noise","The price"]},
      {"q":"Why is the first bill so high?","options":["It belongs to another table","They drank champagne","The restaurant is very expensive"]},
      {"q":"\"Se pone rojo\" shows that the waiter is…","options":["embarrassed","angry","ill"]},
      {"q":"What does Óscar change his mind about?","options":["Paying separately","Eating dessert","Going to the wedding"]}
    ],
    gap: ["boda","reunión","clase"],
    more: [["Soy vegetariano.","I'm vegetarian."],["La sopa está fría.","The soup is cold."],["¿Está incluido el pan?","Is the bread included?"],["Falta un tenedor.","There's a fork missing."],["De postre quiero helado.","I want ice cream for dessert."],["Creo que hay un error.","I think there's a mistake."]]
  },
  "d5": {
    title: "Five minutes away",
    text: [
      ["Min busca el Museo del Prado y no tiene batería en el móvil.","Min is looking for the Prado Museum and has no battery on the phone."],
      ["—Perdón, ¿me puede ayudar? —pregunta a un señor mayor.","\"Excuse me, can you help me?\" Min asks an elderly man."],
      ["—Claro. ¿Qué buscas?","\"Of course. What are you looking for?\""],
      ["—El museo. ¿Está lejos caminando?","\"The museum. Is it far on foot?\""],
      ["—¡No! Cinco minutos. Todo recto, a la derecha, cruzas la plaza…","\"No! Five minutes. Straight on, right, you cross the square…\""],
      ["—Más despacio, por favor.","\"More slowly, please.\""],
      ["El señor mira su reloj y sonríe.","The man looks at his watch and smiles."],
      ["—Mejor vamos juntos. Yo también camino.","\"Better if we go together. I'm walking too.\""],
      ["Por el camino habla de su barrio, de una panadería antigua y de su nieta.","On the way he talks about his neighbourhood, an old bakery and his granddaughter."],
      ["Los cinco minutos se convierten en cuarenta.","The five minutes turn into forty."],
      ["Cuando llegan, el museo ya está cerrado.","When they arrive, the museum is already closed."],
      ["Pero Min no está triste: ahora conoce el barrio mejor que cualquier turista.","But Min isn't sad: Min now knows the neighbourhood better than any tourist."]
    ],
    qs: [
      {"q":"Why does Min need help?","options":["The phone has no battery","The map is wrong","The metro is closed"]},
      {"q":"What does the man decide to do?","options":["Walk with Min","Draw a map","Call a taxi"]},
      {"q":"Why does it take forty minutes?","options":["They talk and look around on the way","They get lost","The museum is very far"]},
      {"q":"How does Min feel at the end?","options":["Happy with the walk","Angry with the man","Tired and sad"]}
    ],
    gap: ["nieta","maleta","moto"],
    more: [["Gira en la segunda calle.","Turn at the second street."],["¿Hay un banco por aquí?","Is there a bank around here?"],["Está al lado de la farmacia.","It's next to the pharmacy."],["Me he perdido.","I'm lost."],["Cruza el puente.","Cross the bridge."],["La plaza está cerca.","The square is near."]]
  },
  "d6": {
    title: "The last metro",
    text: [
      ["Son casi las dos de la mañana y Leo corre hacia el metro.","It's almost two in the morning and Leo is running to the metro."],
      ["Compra un billete en la máquina.","He buys a ticket from the machine."],
      ["—¿Qué línea debo tomar para ir a Sol? —pregunta a una chica.","\"Which line should I take to go to Sol?\" he asks a girl."],
      ["—La dos. Pero tienes que cambiar en Ópera.","\"Line two. But you have to change at Ópera.\""],
      ["—Ah, ahora entiendo. ¡Gracias!","\"Ah, now I understand. Thanks!\""],
      ["El tren llega y los dos suben.","The train arrives and they both get on."],
      ["En Ópera, una voz dice: \"Este es el último tren de la noche\".","At Ópera, a voice says: \"This is the last train of the night.\""],
      ["Leo baja, pero la otra línea ya está cerrada.","Leo gets off, but the other line is already closed."],
      ["—¿Y ahora qué hago? —piensa.","\"Now what do I do?\" he thinks."],
      ["En la calle mira un cartel: \"Sol, 400 metros\".","In the street he sees a sign: \"Sol, 400 metres\"."],
      ["Leo se ríe solo. Está a cinco minutos a pie.","Leo laughs to himself. It's five minutes on foot."],
      ["Ha corrido por toda la ciudad para no caminar cinco minutos.","He has run across the whole city to avoid walking five minutes."]
    ],
    qs: [
      {"q":"What time is it?","options":["Almost two in the morning","Two in the afternoon","Midnight"]},
      {"q":"Why can't he take the second line?","options":["It is already closed","He has no ticket","It is too full"]},
      {"q":"How far is he from Sol?","options":["400 metres","Four stops","Two kilometres"]},
      {"q":"Why does Leo laugh?","options":["He was very close all the time","The girl tells a joke","He finds a taxi"]}
    ],
    gap: ["cartel","regalo","perro"],
    more: [["¿Dónde compro el billete?","Where do I buy the ticket?"],["La próxima parada es Sol.","The next stop is Sol."],["El tren sale a las seis.","The train leaves at six."],["¿Este metro va al centro?","Does this metro go to the centre?"],["Tienes que bajar aquí.","You have to get off here."],["El autobús llega tarde.","The bus is late."]]
  },
  "d7": {
    title: "The green jacket",
    text: [
      ["Carmen entra en una tienda porque llueve, no para comprar.","Carmen goes into a shop because it's raining, not to buy anything."],
      ["—Hola, ¿le ayudo? —pregunta el vendedor.","\"Hello, can I help you?\" asks the shop assistant."],
      ["—Solo estoy mirando, gracias.","\"I'm just looking, thanks.\""],
      ["Entonces ve una chaqueta verde, muy bonita.","Then she sees a green jacket, very pretty."],
      ["—¿Cuánto cuesta esto?","\"How much is this?\""],
      ["—Cuarenta euros. Hoy está a mitad de precio.","\"Forty euros. It's half price today.\""],
      ["—¿Me la puedo probar? Uso la talla M.","\"Can I try it on? I'm a size M.\""],
      ["La chaqueta le queda perfecta. Mete la mano en el bolsillo y encuentra un papel.","The jacket fits perfectly. She puts her hand in the pocket and finds a piece of paper."],
      ["\"Si lees esto, tienes buen gusto. Ana, costurera\".","\"If you're reading this, you have good taste. Ana, dressmaker.\""],
      ["Carmen compra la chaqueta y guarda el papel en su cartera.","Carmen buys the jacket and keeps the note in her purse."],
      ["Cuando sale, ya no llueve.","When she goes out, it isn't raining any more."],
      ["Pero lleva la chaqueta puesta de todos modos.","But she wears the jacket anyway."]
    ],
    qs: [
      {"q":"Why does Carmen go into the shop?","options":["To get out of the rain","To buy a jacket","To meet Ana"]},
      {"q":"What was the jacket's full price?","options":["Eighty euros","Forty euros","Twenty euros"]},
      {"q":"Who is Ana?","options":["The person who made the jacket","The shop assistant","Carmen's friend"]},
      {"q":"What does she find in the pocket?","options":["A note","Some money","A receipt"]}
    ],
    gap: ["bolsillo","bolso","cajón"],
    more: [["¿Tiene esta camisa en azul?","Do you have this shirt in blue?"],["Estos zapatos son caros.","These shoes are expensive."],["¿Dónde están los probadores?","Where are the fitting rooms?"],["Busco un regalo barato.","I'm looking for a cheap present."],["Me llevo los dos.","I'll take both."],["La falda me queda grande.","The skirt is too big for me."]]
  },
  "d8": {
    title: "Grandma's oranges",
    text: [
      ["Los sábados, Hugo va al mercado con su abuela Pilar.","On Saturdays, Hugo goes to the market with his grandmother Pilar."],
      ["Hoy ella está cansada y Hugo va solo por primera vez.","Today she's tired and Hugo goes alone for the first time."],
      ["—¿Puedo probar una? —pregunta en el puesto de naranjas.","\"Can I try one?\" he asks at the orange stall."],
      ["Está dulce, pero su abuela siempre dice: \"Compra las feas\".","It's sweet, but his grandmother always says: \"Buy the ugly ones.\""],
      ["Hugo mira las naranjas bonitas y luego una caja con naranjas feas.","Hugo looks at the pretty oranges and then at a box of ugly ones."],
      ["—Medio kilo de estas, por favor.","\"Half a kilo of these, please.\""],
      ["—¡Tú eres el nieto de Pilar! —dice el vendedor.","\"You're Pilar's grandson!\" says the seller."],
      ["—¿Cómo lo sabe?","\"How do you know?\""],
      ["—Solo ella compra las feas. Son las más dulces.","\"Only she buys the ugly ones. They're the sweetest.\""],
      ["Hugo paga en efectivo y pide un recibo para su abuela.","Hugo pays in cash and asks for a receipt for his grandmother."],
      ["En casa, Pilar corta una naranja y la huele.","At home, Pilar cuts an orange and smells it."],
      ["—Perfecto. El sábado que viene vas solo otra vez.","\"Perfect. Next Saturday you're going alone again.\""]
    ],
    qs: [
      {"q":"Why does Hugo go alone?","options":["His grandmother is tired","He wants to buy a surprise","The market is near"]},
      {"q":"What is Pilar's secret?","options":["Ugly oranges are the sweetest","Oranges are cheaper on Saturdays","She knows the seller well"]},
      {"q":"How does the seller recognise Hugo?","options":["By the oranges he chooses","By his clothes","By his voice"]},
      {"q":"How does Pilar feel about the shopping?","options":["Pleased","Worried","Angry"]}
    ],
    gap: ["caja","cama","silla"],
    more: [["¿A cuánto están los tomates?","How much are the tomatoes?"],["Un kilo de patatas.","A kilo of potatoes."],["¿Es fresco el pescado?","Is the fish fresh?"],["No tengo cambio.","I don't have any change."],["Estas fresas son muy dulces.","These strawberries are very sweet."],["¿Me da una bolsa?","Can you give me a bag?"]]
  },
  "d9": {
    title: "Room 405",
    text: [
      ["Después de catorce horas de viaje, Sora llega al hotel.","After a fourteen-hour journey, Sora arrives at the hotel."],
      ["—Hola, tengo una reserva. Aquí tiene mi pasaporte.","\"Hello, I have a reservation. Here is my passport.\""],
      ["El recepcionista busca su nombre dos veces.","The receptionist looks for the name twice."],
      ["—Lo siento, su reserva es para mañana.","\"I'm sorry, your booking is for tomorrow.\""],
      ["Sora cierra los ojos. En Corea ya es mañana.","Sora closes her eyes. In Korea it's already tomorrow."],
      ["—¿No hay ninguna habitación?","\"Isn't there any room?\""],
      ["—Tenemos una, la 405. Pero el ascensor no funciona.","\"We have one, 405. But the lift isn't working.\""],
      ["Sora sube cuatro pisos con dos maletas.","Sora goes up four floors with two suitcases."],
      ["La habitación es pequeña, pero tiene una terraza.","The room is small, but it has a terrace."],
      ["Desde allí ve toda la ciudad con las luces encendidas.","From there she sees the whole city with its lights on."],
      ["Baja otra vez, solo para preguntar una cosa.","She goes down again, just to ask one thing."],
      ["—¿A qué hora es el desayuno? Y… ¿puedo quedarme en la 405 mañana también?","\"What time is breakfast? And… can I stay in 405 tomorrow too?\""]
    ],
    qs: [
      {"q":"What is wrong with the booking?","options":["It is for the next day","It is for another hotel","It is for two people"]},
      {"q":"Why did Sora probably make the mistake?","options":["The time difference","The language","A wrong name"]},
      {"q":"What is the problem with room 405?","options":["She has to climb the stairs","It has no window","It is noisy"]},
      {"q":"Why does she want to stay there?","options":["The view is beautiful","It is the biggest","It is near breakfast"]}
    ],
    gap: ["luces","tiendas","puertas"],
    more: [["¿Está incluido el desayuno?","Is breakfast included?"],["Me quedo tres noches.","I'm staying three nights."],["La llave no abre.","The key doesn't open the door."],["¿Hay wifi en la habitación?","Is there wifi in the room?"],["Una habitación doble, por favor.","A double room, please."],["¿Dónde puedo aparcar?","Where can I park?"]]
  },
  "d10": {
    title: "The forgotten bear",
    text: [
      ["Es el último día de vacaciones de la familia Park.","It's the last day of the Park family's holiday."],
      ["El padre llama a recepción: —Una toalla más, por favor.","The father calls reception: \"One more towel, please.\""],
      ["—¿Puedo salir más tarde? Nuestro avión es a las seis.","\"Can I check out later? Our plane is at six.\""],
      ["—Sí, hasta la una. Después puede dejar las maletas aquí.","\"Yes, until one. After that you can leave the suitcases here.\""],
      ["La familia come cerca del hotel y toma un taxi al aeropuerto.","The family has lunch near the hotel and takes a taxi to the airport."],
      ["En el taxi, la niña empieza a llorar.","In the taxi, the little girl starts crying."],
      ["—¡Mi oso! ¡Está en la cama del hotel!","\"My bear! It's on the hotel bed!\""],
      ["El padre llama enseguida.","The father calls straight away."],
      ["—Tranquilo —dice la recepcionista—, el oso está aquí, y ha dormido muy bien.","\"Don't worry,\" says the receptionist, \"the bear is here, and it slept very well.\""],
      ["Una semana después llega un paquete a Corea.","A week later a parcel arrives in Korea."],
      ["Dentro está el oso, con una foto en la piscina y una nota: \"¡Gracias por su visita!\".","Inside is the bear, with a photo by the pool and a note: \"Thank you for your visit!\""],
      ["Muchas gracias por su ayuda, escribe la niña con su madre.","\"Thank you very much for your help,\" the girl writes with her mother."]
    ],
    qs: [
      {"q":"Why do they want to leave later?","options":["Their plane is in the evening","They are tired","It is raining"]},
      {"q":"Why does the girl cry?","options":["She left her bear at the hotel","She doesn't want to fly","She is hungry"]},
      {"q":"How does the bear get home?","options":["In a parcel","In the suitcase","With the receptionist"]},
      {"q":"What shows the staff have a sense of humour?","options":["The bear's photo by the pool","The extra towel","The free storage"]}
    ],
    gap: ["llorar","cantar","correr"],
    more: [["El aire no funciona.","The air con isn't working."],["¿Me puede despertar a las siete?","Can you wake me up at seven?"],["Necesito otra almohada.","I need another pillow."],["Quiero pagar la habitación.","I want to pay for the room."],["Hay mucho ruido por la noche.","It's very noisy at night."],["¿Nos llama un taxi?","Can you call us a taxi?"]]
  },
  "d11": {
    title: "The quiet driver",
    text: [
      ["—Al aeropuerto, por favor —dice Alba, muy nerviosa.","\"To the airport, please,\" says Alba, very nervous."],
      ["Su avión sale en dos horas.","Her plane leaves in two hours."],
      ["—¿Cuánto tiempo tardamos?","\"How long will it take?\""],
      ["El taxista no contesta. Solo mueve la cabeza.","The taxi driver doesn't answer. He just nods."],
      ["Hay mucho tráfico y dentro del coche hace calor.","There's a lot of traffic and it's hot inside the car."],
      ["—¿Puede poner el aire?","\"Can you put the air con on?\""],
      ["Él lo pone sin decir nada. Alba piensa que está enfadado.","He puts it on without saying anything. Alba thinks he's angry."],
      ["De repente sale de la avenida y toma calles muy pequeñas.","Suddenly he leaves the avenue and takes very small streets."],
      ["—¿Adónde vamos? —pregunta ella, preocupada.","\"Where are we going?\" she asks, worried."],
      ["Diez minutos más tarde están en la puerta del aeropuerto.","Ten minutes later they're at the airport door."],
      ["El taxista le da una tarjeta: \"Hoy no tengo voz. ¡Buen viaje!\".","The driver gives her a card: \"I've lost my voice today. Have a good trip!\""],
      ["Alba se ríe y le deja una buena propina.","Alba laughs and leaves him a good tip."]
    ],
    qs: [
      {"q":"Why is Alba nervous?","options":["She has to catch a plane","She doesn't know the city","She lost her ticket"]},
      {"q":"Why does the driver leave the avenue?","options":["To avoid the traffic","To get petrol","To pick up a friend"]},
      {"q":"Why doesn't he speak?","options":["He has lost his voice","He is angry","He doesn't understand her"]},
      {"q":"\"Propina\" is…","options":["extra money for good service","a ticket","a small gift"]}
    ],
    gap: ["voz","coche","tiempo"],
    more: [["¿Cuánto cuesta ir al centro?","How much is it to go to the centre?"],["Tengo prisa.","I'm in a hurry."],["Quédese con el cambio.","Keep the change."],["Vamos por la autopista.","Let's take the motorway."],["Abra el maletero, por favor.","Open the boot, please."],["A la salida del parque.","At the park exit."]]
  },
  "d12": {
    title: "Grandfather's remedy",
    text: [
      ["Desde anoche, a Iván le duele la cabeza.","Iván has had a headache since last night."],
      ["También tiene un poco de fiebre.","He also has a slight fever."],
      ["Su abuelo dice: —Una cebolla al lado de la cama y mañana estás bien.","His grandfather says: \"An onion next to the bed and tomorrow you'll be fine.\""],
      ["Iván prefiere ir a la farmacia.","Iván prefers to go to the pharmacy."],
      ["—Me duele la cabeza desde anoche —explica.","\"I've had a headache since last night,\" he explains."],
      ["—Le recomiendo estas pastillas.","\"I recommend these tablets.\""],
      ["—¿Cómo tomo esto? ¿Da sueño?","\"How do I take this? Does it make you sleepy?\""],
      ["—Una cada ocho horas, después de comer. Y sí, da un poco de sueño.","\"One every eight hours, after eating. And yes, it makes you a bit sleepy.\""],
      ["Iván toma una pastilla y duerme diez horas.","Iván takes a tablet and sleeps for ten hours."],
      ["Por la mañana está mucho mejor.","In the morning he's much better."],
      ["—¡Gracias, pastillas! —dice. Entonces huele algo raro.","\"Thank you, tablets!\" he says. Then he smells something strange."],
      ["Debajo de la cama hay una cebolla enorme. Su abuelo sonríe en la puerta.","Under the bed there's a huge onion. His grandfather is smiling at the door."]
    ],
    qs: [
      {"q":"What is the grandfather's remedy?","options":["An onion by the bed","Hot soup","A long walk"]},
      {"q":"When should Iván take the tablets?","options":["Every eight hours, after eating","Once a day, before bed","Only when it hurts"]},
      {"q":"Who put the onion under the bed?","options":["The grandfather","The pharmacist","Iván"]},
      {"q":"What does the grandfather probably think?","options":["The onion cured Iván","The tablets are great","Iván is still ill"]}
    ],
    gap: ["fiebre","suerte","prisa"],
    more: [["Me duele la garganta.","My throat hurts."],["¿Necesito receta?","Do I need a prescription?"],["Tengo tos.","I have a cough."],["Beba mucha agua.","Drink a lot of water."],["¿Tiene algo para la fiebre?","Do you have something for a fever?"],["Me siento mejor hoy.","I feel better today."]]
  },
  "d13": {
    title: "The secret of the language café",
    text: [
      ["Todos los jueves hay un encuentro de idiomas en un bar de Malasaña.","Every Thursday there's a language meetup in a bar in Malasaña."],
      ["Jin va por primera vez y se sienta en una esquina.","Jin goes for the first time and sits in a corner."],
      ["—¡Hola! Soy Carlos. ¿De dónde eres?","\"Hi! I'm Carlos. Where are you from?\""],
      ["—Mucho gusto. Soy de Corea. Estoy estudiando español.","\"Nice to meet you. I'm from Korea. I'm studying Spanish.\""],
      ["—¿Te gusta la ciudad?","\"Do you like the city?\""],
      ["—Me encanta Madrid. Pero todavía me cuesta hablar.","\"I love Madrid. But I still find speaking hard.\""],
      ["Carlos señala a un hombre que cuenta chistes en la barra.","Carlos points at a man telling jokes at the bar."],
      ["—¿Ves a Peter? Hace un año no decía ni una palabra.","\"Do you see Peter? A year ago he didn't say a single word.\""],
      ["—¿Y qué hizo?","\"And what did he do?\""],
      ["—Cometer cien errores cada noche. Al principio nos reíamos con él; ahora nos reímos de sus chistes.","\"Make a hundred mistakes every night. At first we laughed along with him; now we laugh at his jokes.\""],
      ["Jin respira, se levanta y va a la barra.","Jin takes a breath, stands up and goes to the bar."],
      ["—Hola, Peter. Hoy quiero cometer mis primeros diez errores.","\"Hello, Peter. Today I want to make my first ten mistakes.\""]
    ],
    qs: [
      {"q":"How often is the meetup?","options":["Every Thursday","Every day","Once a year"]},
      {"q":"What does Jin find difficult?","options":["Speaking Spanish","Living in Madrid","Reading Spanish"]},
      {"q":"How did Peter improve?","options":["He spoke a lot and made mistakes","He studied alone at home","He moved to Spain as a child"]},
      {"q":"What does Jin decide?","options":["To start talking","To go home","To take a course"]}
    ],
    gap: ["esquina","playa","cama"],
    more: [["Llevo dos años estudiando.","I've been studying for two years."],["¿Hablas inglés?","Do you speak English?"],["Vivo cerca de aquí.","I live near here."],["Aprendo algo nuevo cada día.","I learn something new every day."],["Tu acento es muy bueno.","Your accent is very good."],["Me gusta conocer gente.","I like meeting people."]]
  },
  "d14": {
    title: "Seven o'clock in the square",
    text: [
      ["Paula y Jun se conocen en el gimnasio.","Paula and Jun meet at the gym."],
      ["A los dos les gusta hacer ejercicio y comer bien.","They both like exercising and eating well."],
      ["—¿Me recomiendas un lugar para comer tapas? —pregunta Jun.","\"Can you recommend a place to eat tapas?\" asks Jun."],
      ["—Conozco un bar increíble. ¿Vamos mañana?","\"I know an amazing bar. Shall we go tomorrow?\""],
      ["—¡Vale! ¿A qué hora quedamos?","\"OK! What time shall we meet?\""],
      ["—A las siete en la plaza. ¡Hasta mañana!","\"At seven in the square. See you tomorrow!\""],
      ["Al día siguiente, Jun llega a las siete en punto.","The next day, Jun arrives at seven on the dot."],
      ["Espera diez minutos, veinte minutos… Paula no está.","Jun waits ten minutes, twenty minutes… Paula isn't there."],
      ["Le manda un mensaje: \"¿Estás bien?\".","Jun sends her a message: \"Are you OK?\""],
      ["\"¡Sí! ¡Estoy en la plaza!\", contesta ella.","\"Yes! I'm in the square!\" she answers."],
      ["Entonces Jun mira el nombre en la pared: Plaza Mayor.","Then Jun looks at the name on the wall: Plaza Mayor."],
      ["En esta ciudad hay doce plazas, y nadie ha preguntado en cuál.","There are twelve squares in this city, and nobody asked which one."]
    ],
    qs: [
      {"q":"Where do they meet for the first time?","options":["At the gym","In a bar","In the square"]},
      {"q":"What do they plan to do?","options":["Eat tapas","Go running","See a film"]},
      {"q":"Why don't they find each other?","options":["They are in different squares","Paula is late","Jun has the wrong day"]},
      {"q":"What should they have asked?","options":["Which square","What time","Which bar"]}
    ],
    gap: ["pared","mesa","mano"],
    more: [["Me gusta nadar los domingos.","I like swimming on Sundays."],["¿Quedamos a las ocho?","Shall we meet at eight?"],["Hoy no puedo, lo siento.","I can't today, sorry."],["Nos vemos en el bar.","See you at the bar."],["¿Qué haces el sábado?","What are you doing on Saturday?"],["Lo pasamos genial.","We had a great time."]]
  },
  "p001": {
    title: "Two years later",
    text: [
      ["Clara espera en la cola del supermercado.","Clara is waiting in the supermarket queue."],
      ["Alguien le toca el hombro. Es Bruno, un amigo de la universidad.","Someone taps her on the shoulder. It's Bruno, a friend from university."],
      ["—¡Clara! ¡Estás igual! ¿Qué tal todo?","\"Clara! You haven't changed! How's everything?\""],
      ["—¡Bruno! Bien, pero tengo mucho trabajo. ¿Y tú?","\"Bruno! Fine, but I have a lot of work. And you?\""],
      ["—Yo dejé la oficina. Ahora hago pan.","\"I left the office. Now I make bread.\""],
      ["Clara no lo cree. Bruno era el chico más serio de la clase.","Clara can't believe it. Bruno was the most serious boy in the class."],
      ["—Me levanto a las cuatro, pero soy feliz —dice él.","\"I get up at four, but I'm happy,\" he says."],
      ["La cola avanza y Clara mira su cesta: lleva pan de plástico.","The queue moves and Clara looks at her basket: she has bread in plastic."],
      ["Bruno también lo ve y pone cara de dolor.","Bruno sees it too and makes a pained face."],
      ["—Deja eso. Ven mañana a mi panadería.","\"Leave that. Come to my bakery tomorrow.\""],
      ["—Vale. ¡Nos vemos pronto!","\"OK. See you soon!\""],
      ["Clara sale sin pan, pero con un plan.","Clara leaves without bread, but with a plan."]
    ],
    qs: [
      {"q":"Where do Clara and Bruno meet?","options":["At the supermarket","At a bakery","At university"]},
      {"q":"What is Bruno's job now?","options":["He's a baker","He works in an office","He's a teacher"]},
      {"q":"Why does Bruno look pained?","options":["He sees the bread in her basket","He hurts his shoulder","He is tired of waiting"]},
      {"q":"What will Clara do tomorrow?","options":["Visit the bakery","Start a new job","Go to the supermarket"]}
    ],
    gap: ["cesta","casa","mano"],
    more: [["¿Cómo está tu familia?","How is your family?"],["Hace mucho que no te veo.","I haven't seen you for ages."],["Todo bien, sin novedades.","All good, nothing new."],["Me alegro de verte.","I'm glad to see you."],["¿Sigues en el mismo trabajo?","Are you still in the same job?"],["Dale recuerdos a tu madre.","Say hello to your mother."]]
  },
  "p002": {
    title: "Always late",
    text: [
      ["Todos saben que Rafa llega tarde a todo.","Everyone knows that Rafa is late for everything."],
      ["Hoy tiene una cena con sus amigos a las nueve.","Today he has a dinner with his friends at nine."],
      ["A las nueve escribe: \"Llego un poco tarde\".","At nine he writes: \"I'll be a bit late.\""],
      ["A las nueve y cuarto: \"Llego en diez minutos\".","At quarter past nine: \"I'll be there in ten minutes.\""],
      ["En realidad, todavía está en la ducha.","In fact, he's still in the shower."],
      ["A las diez entra corriendo en el restaurante.","At ten he runs into the restaurant."],
      ["¡La mesa está vacía!","The table is empty!"],
      ["—¿Se han ido sin mí? —pregunta al camarero.","\"Have they left without me?\" he asks the waiter."],
      ["—No. Todavía no ha llegado nadie.","\"No. Nobody has arrived yet.\""],
      ["En ese momento recibe un mensaje de Lola.","At that moment he gets a message from Lola."],
      ["\"Rafa, la cena es a las diez y media. A ti te dijimos las nueve\".","\"Rafa, dinner is at half past ten. We told you nine.\""],
      ["Rafa se sienta solo, pide agua y, por primera vez en su vida, espera a los demás.","Rafa sits down alone, orders water and, for the first time in his life, waits for the others."]
    ],
    qs: [
      {"q":"Where is Rafa when he writes \"ten minutes\"?","options":["In the shower","On the bus","In the restaurant"]},
      {"q":"Why is the table empty?","options":["Dinner starts later","His friends got angry","It is the wrong restaurant"]},
      {"q":"Why did his friends tell him nine?","options":["Because he is always late","By mistake","Because the restaurant changed it"]},
      {"q":"What is new for Rafa?","options":["He has to wait for the others","He eats alone every day","He drinks water"]}
    ],
    gap: ["vacía","llena","sucia"],
    more: [["Perdón por el retraso.","Sorry for the delay."],["El tráfico está fatal.","The traffic is terrible."],["¿Lo dejamos para el jueves?","Shall we leave it for Thursday?"],["Salgo ahora de casa.","I'm leaving home now."],["¿A qué hora te viene bien?","What time suits you?"],["Te aviso cuando llegue.","I'll let you know when I arrive."]]
  },
  "p003": {
    title: "A quiet weekend",
    text: [
      ["Es viernes. En la oficina, todos hablan de sus planes.","It's Friday. At the office, everyone is talking about their plans."],
      ["—¿Qué haces este finde, Alicia?","\"What are you doing this weekend, Alicia?\""],
      ["—Voy a descansar en casa. No quiero ver a nadie.","\"I'm going to rest at home. I don't want to see anyone.\""],
      ["El sábado por la mañana, Alicia hace té y abre un libro.","On Saturday morning, Alicia makes tea and opens a book."],
      ["A las once llama su vecina: —Voy al mercado, ¿vienes conmigo?","At eleven her neighbour calls: \"I'm going to the market, do you want to come with me?\""],
      ["Solo es media hora, así que va.","It's only half an hour, so she goes."],
      ["En el mercado se encuentra con su primo, que prepara una barbacoa.","At the market she runs into her cousin, who is preparing a barbecue."],
      ["—¡Buena idea! —dice la vecina antes que Alicia.","\"Good idea!\" says the neighbour before Alicia can."],
      ["En la barbacoa alguien tiene entradas para un concierto.","At the barbecue someone has tickets for a concert."],
      ["El domingo por la noche, Alicia vuelve por fin a su sofá.","On Sunday night, Alicia finally gets back to her sofa."],
      ["El té está frío y el libro sigue en la página uno.","The tea is cold and the book is still on page one."],
      ["Ha sido su mejor fin de semana en meses.","It's been her best weekend in months."]
    ],
    qs: [
      {"q":"What was Alicia's plan?","options":["To rest at home alone","To go to a concert","To visit her cousin"]},
      {"q":"What happened first on Saturday?","options":["Her neighbour called","She went to a barbecue","She went to a concert"]},
      {"q":"How much did she read?","options":["Almost nothing","Half the book","The whole book"]},
      {"q":"How does she feel about the weekend?","options":["It was great","It was a waste of time","It was boring"]}
    ],
    gap: ["sofá","coche","trabajo"],
    more: [["El domingo hay mercado.","There's a market on Sunday."],["¿Vamos al cine esta noche?","Shall we go to the cinema tonight?"],["Este sábado trabajo.","I'm working this Saturday."],["Prefiero un plan tranquilo.","I prefer a quiet plan."],["Vamos a la playa si hace sol.","Let's go to the beach if it's sunny."],["¿A qué hora empieza?","What time does it start?"]]
  },
  "p004": {
    title: "The new colleague",
    text: [
      ["En su primer día, Daniel llega media hora antes.","On his first day, Daniel arrives half an hour early."],
      ["La oficina está vacía, pero hay un hombre que riega las plantas.","The office is empty, but there's a man watering the plants."],
      ["—Hola, soy nuevo aquí. Trabajo en marketing —dice Daniel.","\"Hello, I'm new here. I work in marketing,\" says Daniel."],
      ["—Encantado de conocerte. Yo soy Manuel.","\"Pleased to meet you. I'm Manuel.\""],
      ["—¿En qué trabajas, Manuel?","\"What do you do, Manuel?\""],
      ["—Hago un poco de todo.","\"I do a bit of everything.\""],
      ["Hablan de plantas, de café y de lo malo que es el ascensor.","They talk about plants, coffee and how bad the lift is."],
      ["—Dicen que el jefe es muy serio —comenta Daniel.","\"They say the boss is very serious,\" Daniel remarks."],
      ["Manuel se ríe tanto que se le cae el agua.","Manuel laughs so much that he spills the water."],
      ["A las nueve empieza la reunión de bienvenida.","At nine the welcome meeting begins."],
      ["—Buenos días a todos —dice el director.","\"Good morning, everyone,\" says the director."],
      ["Es Manuel, y todavía tiene los zapatos mojados.","It's Manuel, and his shoes are still wet."]
    ],
    qs: [
      {"q":"What is Manuel doing when Daniel arrives?","options":["Watering the plants","Repairing the lift","Making coffee"]},
      {"q":"What does Daniel think at first?","options":["Manuel is an ordinary employee","Manuel is a customer","Manuel is new too"]},
      {"q":"Who is Manuel really?","options":["The director","The gardener","A designer"]},
      {"q":"Why are his shoes wet?","options":["He spilled water while laughing","It was raining","He fell in the street"]}
    ],
    gap: ["zapatos","ojos","gatos"],
    more: [["¿Dónde está mi mesa?","Where is my desk?"],["Este es mi compañero Luis.","This is my colleague Luis."],["Empiezo a las nueve.","I start at nine."],["Antes trabajaba en un banco.","I used to work in a bank."],["¿Comemos juntos hoy?","Shall we have lunch together today?"],["Mi jefa es muy amable.","My boss is very kind."]]
  },
  "p005": {
    title: "The meeting about meetings",
    text: [
      ["Es la tercera reunión del día y nadie sabe el tema.","It's the third meeting of the day and nobody knows the topic."],
      ["—Hay que preparar el informe —dice el jefe.","\"We have to prepare the report,\" says the boss."],
      ["—Tengo una pregunta —dice Sara—. ¿Para cuándo es?","\"I have a question,\" says Sara. \"When is it for?\""],
      ["—Para el viernes.","\"For Friday.\""],
      ["—¿Y de qué trata el informe?","\"And what is the report about?\""],
      ["El jefe mira sus papeles durante un momento muy largo.","The boss looks at his papers for a very long moment."],
      ["—Trata de cómo perdemos el tiempo en el trabajo.","\"It's about how we waste time at work.\""],
      ["Todos se quedan en silencio.","Everyone goes silent."],
      ["Sara levanta la mano otra vez: —Propongo hacer menos reuniones.","Sara raises her hand again: \"I suggest having fewer meetings.\""],
      ["—¡Estoy de acuerdo! —dicen ocho personas a la vez.","\"I agree!\" say eight people at once."],
      ["El jefe escribe la idea y sonríe.","The boss writes the idea down and smiles."],
      ["—Perfecto. Mañana hacemos una reunión para hablar de eso.","\"Perfect. We'll have a meeting tomorrow to talk about that.\""]
    ],
    qs: [
      {"q":"What is the report about?","options":["Wasting time at work","New customers","The company's plants"]},
      {"q":"When is the report due?","options":["Friday","Tomorrow","Monday"]},
      {"q":"What does Sara suggest?","options":["Fewer meetings","More people","A longer report"]},
      {"q":"Why is the ending funny?","options":["They'll have a meeting about having fewer meetings","The boss forgets the idea","Nobody agrees with Sara"]}
    ],
    gap: ["silencio","casa","peligro"],
    more: [["La reunión empieza a las diez.","The meeting starts at ten."],["No estoy seguro de eso.","I'm not sure about that."],["¿Puedes explicarlo otra vez?","Can you explain it again?"],["Tenemos poco tiempo.","We have little time."],["Me parece una buena idea.","It seems a good idea to me."],["Hablamos después de comer.","We'll talk after lunch."]]
  },
  "p006": {
    title: "The computer doctor",
    text: [
      ["El ordenador de Gloria no funciona y tiene que enviar un documento en una hora.","Gloria's computer isn't working and she has to send a document in an hour."],
      ["Llama a Iker, el chico nuevo de la mesa de al lado.","She calls Iker, the new boy at the next desk."],
      ["—¿Tienes un momento? No funciona el ordenador.","\"Do you have a moment? The computer isn't working.\""],
      ["Iker se sienta y prueba todos los botones.","Iker sits down and tries all the buttons."],
      ["Mira por delante, por detrás y por debajo de la mesa.","He looks in front, behind and under the desk."],
      ["—¿Es grave? —pregunta ella.","\"Is it serious?\" she asks."],
      ["—Muy grave —contesta él, con cara de médico.","\"Very serious,\" he answers, looking like a doctor."],
      ["Luego coge un cable del suelo y lo enchufa.","Then he picks up a cable from the floor and plugs it in."],
      ["La pantalla se enciende.","The screen comes on."],
      ["—¡Me has salvado! —dice Gloria, un poco roja.","\"You've saved me!\" says Gloria, a little red."],
      ["—No se lo digo a nadie —promete Iker.","\"I won't tell anyone,\" Iker promises."],
      ["Desde ese día, siempre hay un café en su mesa por la mañana.","From that day on, there's always a coffee on his desk in the morning."]
    ],
    qs: [
      {"q":"Why is Gloria in a hurry?","options":["She has to send a document","She has a meeting","She is going home"]},
      {"q":"What was the problem?","options":["The computer wasn't plugged in","The screen was broken","It had a virus"]},
      {"q":"Why does Gloria go red?","options":["The mistake was very simple","She is ill","She is angry with Iker"]},
      {"q":"Who probably leaves the coffee?","options":["Gloria","The boss","Iker"]}
    ],
    gap: ["cable","libro","gato"],
    more: [["¿Me echas una mano?","Can you give me a hand?"],["No encuentro el archivo.","I can't find the file."],["La impresora no tiene papel.","The printer has no paper."],["Gracias por tu ayuda.","Thanks for your help."],["¿Sabes usar esto?","Do you know how to use this?"],["Te debo un café.","I owe you a coffee."]]
  },
  "p007": {
    title: "The bench",
    text: [
      ["Son las siete de la tarde y el gimnasio está lleno.","It's seven in the evening and the gym is full."],
      ["Óliver necesita el banco, pero hay una toalla encima.","Óliver needs the bench, but there's a towel on it."],
      ["—¿Estás usando esto? —pregunta a una mujer.","\"Are you using this?\" he asks a woman."],
      ["—No, yo también espero.","\"No, I'm waiting too.\""],
      ["Esperan cinco minutos y no viene nadie.","They wait five minutes and nobody comes."],
      ["—¿Y si nos turnamos? —propone ella.","\"What if we take turns?\" she suggests."],
      ["Hacen tres series cada uno y hablan entre una y otra.","They do three sets each and chat in between."],
      ["Se llama Nuria y entrena tres veces por semana, como él.","Her name is Nuria and she trains three times a week, like him."],
      ["Al final llega el dueño de la toalla: un señor de ochenta años.","Finally the owner of the towel arrives: a man of eighty."],
      ["—Perdonad, estaba en la sauna. ¿Cuánto peso tenéis ahí?","\"Sorry, I was in the sauna. How much weight have you got there?\""],
      ["—Cuarenta kilos —dice Óliver, orgulloso.","\"Forty kilos,\" says Óliver proudly."],
      ["—Ah, solo para calentar —dice el señor, y pone veinte más.","\"Ah, just to warm up,\" says the man, and adds twenty more."]
    ],
    qs: [
      {"q":"Why can't Óliver use the bench at first?","options":["There is a towel on it","It is broken","Nuria is using it"]},
      {"q":"What do Óliver and Nuria decide to do?","options":["Take turns","Go home","Ask the trainer"]},
      {"q":"Where was the owner of the towel?","options":["In the sauna","In the shower","At home"]},
      {"q":"What is surprising about the old man?","options":["He lifts more than Óliver","He owns the gym","He knows Nuria"]}
    ],
    gap: ["peso","dinero","tiempo"],
    more: [["¿Está libre esta máquina?","Is this machine free?"],["Me quedan dos series.","I have two sets left."],["Hoy toca espalda.","It's back day today."],["Hay que calentar primero.","You have to warm up first."],["¿Me ayudas con el peso?","Can you help me with the weight?"],["Entreno antes de trabajar.","I train before work."]]
  },
  "p008": {
    title: "The easy route",
    text: [
      ["El entrenador dice que hoy la ruta es \"fácil\".","The trainer says that today's route is \"easy\"."],
      ["Vera se pone sus zapatillas nuevas y sonríe.","Vera puts on her new trainers and smiles."],
      ["Después de dos kilómetros, Vera ya está sudando muchísimo.","After two kilometres, Vera is already sweating a lot."],
      ["—¿Seguimos un poco más? —grita el entrenador.","\"Shall we do a bit more?\" shouts the trainer."],
      ["—Voy a beber agua —dice ella, para ganar tiempo.","\"I'm going to drink some water,\" she says, to gain time."],
      ["En la montaña le duelen las piernas, los pies y hasta el pelo.","On the mountain her legs, her feet and even her hair hurt."],
      ["—Estoy muy cansada, pero me siento bien.","\"I'm exhausted, but I feel good.\""],
      ["Arriba se ve todo el valle, y nadie habla durante un minuto.","From the top you can see the whole valley, and nobody speaks for a minute."],
      ["Entonces una abuela pasa corriendo con su perro.","Then a grandmother runs past with her dog."],
      ["—¡Buenos días! ¡Qué ruta más tranquila! —dice.","\"Good morning! What a gentle route!\" she says."],
      ["Vera mira al entrenador.","Vera looks at the trainer."],
      ["—Vale —dice—. El jueves vuelvo.","\"OK,\" she says. \"I'll be back on Thursday.\""]
    ],
    qs: [
      {"q":"What does Vera do to get a rest?","options":["She drinks water","She sits in a car","She calls a friend"]},
      {"q":"How does Vera feel on the mountain?","options":["Tired but good","Bored","Angry and cold"]},
      {"q":"What can they see from the top?","options":["The whole valley","The sea","The city lights"]},
      {"q":"Why does Vera decide to come back?","options":["The grandmother inspires her","The trainer insists","She forgot her shoes"]}
    ],
    gap: ["valle","hotel","cielo"],
    more: [["Me duele la espalda.","My back hurts."],["Necesito descansar un minuto.","I need to rest for a minute."],["Mañana voy a tener agujetas.","I'm going to be sore tomorrow."],["¡Un poco más, ya casi está!","A bit more, almost there!"],["Hoy he corrido cinco kilómetros.","I ran five kilometres today."],["Después del deporte duermo mejor.","I sleep better after sport."]]
  },
  "p009": {
    title: "The same suitcase",
    text: [
      ["El avión de Emma llega a Sevilla a medianoche.","Emma's plane arrives in Seville at midnight."],
      ["Las maletas salen una a una, y al final queda solo una.","The suitcases come out one by one, and in the end only one is left."],
      ["Es negra y grande, como la de Emma, pero tiene una cinta amarilla.","It's black and big, like Emma's, but it has a yellow ribbon."],
      ["—Mi maleta no está —explica en el mostrador.","\"My suitcase isn't here,\" she explains at the desk."],
      ["—¿Cómo es?","\"What does it look like?\""],
      ["—Negra y grande. Creo que alguien se la ha llevado por error.","\"Black and big. I think someone took it by mistake.\""],
      ["El empleado abre la otra maleta: hay zapatos de payaso y una nariz roja.","The employee opens the other suitcase: there are clown shoes and a red nose."],
      ["En ese momento suena el teléfono.","At that moment the phone rings."],
      ["Es un hombre desesperado: tiene una fiesta infantil por la mañana y solo ha encontrado libros de derecho.","It's a desperate man: he has a children's party in the morning and has only found law books."],
      ["A la una se encuentran en la puerta del hotel de Emma.","At one they meet at the door of Emma's hotel."],
      ["Cambian las maletas y él le regala un globo en forma de perro.","They swap suitcases and he gives her a balloon in the shape of a dog."],
      ["Al día siguiente, Emma entra en el juzgado con el globo en el bolso.","The next day, Emma walks into the courthouse with the balloon in her bag."]
    ],
    qs: [
      {"q":"How is the other suitcase different?","options":["It has a yellow ribbon","It is smaller","It is red"]},
      {"q":"What is the man's job?","options":["He's a clown","He's a lawyer","He's a pilot"]},
      {"q":"What does Emma probably do?","options":["She's a lawyer","She's a teacher","She works at the airport"]},
      {"q":"How is the problem solved?","options":["They meet and swap suitcases","The airline sends it by post","Emma buys new clothes"]}
    ],
    gap: ["payaso","médico","bebé"],
    more: [["Mi vuelo llega a las diez.","My flight arrives at ten."],["¿Dónde recojo las maletas?","Where do I collect the luggage?"],["Aquí está mi número de vuelo.","Here is my flight number."],["La maleta está rota.","The suitcase is broken."],["¿Me puede dar un recibo?","Can you give me a receipt?"],["Estoy en el hotel Sol.","I'm at the Sol hotel."]]
  },
  "p010": {
    title: "A phone in the park",
    text: [
      ["Tomás se sienta en un banco y busca su móvil.","Tomás sits down on a bench and looks for his phone."],
      ["No está en el bolsillo. No está en la mochila.","It isn't in his pocket. It isn't in his backpack."],
      ["—¡He perdido mi móvil! —le dice a una señora.","\"I've lost my phone!\" he tells a lady."],
      ["—Tranquilo. ¿Quiere llamar a su número?","\"Don't worry. Do you want to call your number?\""],
      ["—¿Puedo usar su teléfono? ¡Gracias!","\"Can I use your phone? Thank you!\""],
      ["Llama y escuchan una música muy cerca.","He calls and they hear music very close by."],
      ["La música viene de un árbol.","The music is coming from a tree."],
      ["Arriba, un pájaro negro mira la pantalla con mucho interés.","Up there, a black bird is looking at the screen with great interest."],
      ["—¿Dónde está la policía? —pregunta Tomás.","\"Where is the police station?\" asks Tomás."],
      ["—La policía no detiene pájaros —se ríe la señora, y saca un trozo de pan.","\"The police don't arrest birds,\" laughs the lady, and takes out a piece of bread."],
      ["El pájaro mira el pan, mira el móvil y toma una decisión.","The bird looks at the bread, looks at the phone and makes a decision."],
      ["El móvil cae sobre la hierba. Tiene tres fotos nuevas: todas de un ojo negro.","The phone falls on the grass. It has three new photos: all of a black eye."]
    ],
    qs: [
      {"q":"How do they find the phone?","options":["They call it and hear music","They look at a map","A child sees it"]},
      {"q":"Who has the phone?","options":["A bird","A thief","The lady"]},
      {"q":"How does the lady solve the problem?","options":["With a piece of bread","By climbing the tree","By calling the police"]},
      {"q":"Whose eye is in the photos?","options":["The bird's","Tomás's","The lady's"]}
    ],
    gap: ["árbol","coche","bolso"],
    more: [["Me han robado la cartera.","My wallet has been stolen."],["Llame a una ambulancia, por favor.","Call an ambulance, please."],["¿Hay un hospital cerca?","Is there a hospital nearby?"],["No sé dónde estoy.","I don't know where I am."],["Se me ha caído aquí.","I dropped it here."],["Necesito hablar con alguien.","I need to speak to someone."]]
  },
  "p011": {
    title: "Platform four",
    text: [
      ["El tren de Lidia sale a las 18:00, pero el panel dice \"con retraso\".","Lidia's train leaves at 18:00, but the board says \"delayed\"."],
      ["—¿El tren llega tarde? —pregunta en información.","\"Is the train late?\" she asks at the information desk."],
      ["—Sí, una hora. Quizá dos.","\"Yes, an hour. Maybe two.\""],
      ["Lidia tiene el examen de su vida mañana en Valencia.","Lidia has the exam of her life tomorrow in Valencia."],
      ["En el andén, un músico abre la funda de su violín.","On the platform, a musician opens his violin case."],
      ["—Yo también he perdido la conexión —dice—. ¿Toco algo?","\"I've missed my connection too,\" he says. \"Shall I play something?\""],
      ["Empieza a tocar y la gente deja de mirar el reloj.","He starts to play and people stop looking at the clock."],
      ["Un niño baila con su abuelo; alguien reparte galletas.","A boy dances with his grandfather; someone hands out biscuits."],
      ["Lidia abre sus libros en el suelo y estudia con música.","Lidia opens her books on the floor and studies to the music."],
      ["A las ocho anuncian el próximo tren y todos suben cantando.","At eight they announce the next train and everyone gets on singing."],
      ["Al día siguiente, la última pregunta del examen es sobre la historia del violín.","The next day, the last question of the exam is about the history of the violin."],
      ["Lidia sonríe y empieza a escribir.","Lidia smiles and starts to write."]
    ],
    qs: [
      {"q":"Why is Lidia going to Valencia?","options":["She has an exam","She plays the violin","She is visiting family"]},
      {"q":"What does the musician do?","options":["He plays to pass the time","He asks for money","He sells biscuits"]},
      {"q":"What does Lidia do while waiting?","options":["She studies","She sleeps","She dances"]},
      {"q":"Why does Lidia smile in the exam?","options":["She has just met a violinist","The exam is cancelled","She sees a friend"]}
    ],
    gap: ["andén","parque","teatro"],
    more: [["¿De qué andén sale?","Which platform does it leave from?"],["El tren de las ocho está lleno.","The eight o'clock train is full."],["¿Hay un tren más temprano?","Is there an earlier train?"],["Tengo que cambiar en Madrid.","I have to change in Madrid."],["¿Cuánto dura el viaje?","How long is the journey?"],["Este asiento está ocupado.","This seat is taken."]]
  },
  "p012": {
    title: "The housewarming",
    text: [
      ["Es la primera vez que Yuna va a casa de Marta.","It's the first time Yuna has been to Marta's house."],
      ["Lleva unas flores y está un poco nerviosa.","Yuna is carrying flowers and is a little nervous."],
      ["—¡Bienvenida! Pasa. ¡Qué bien que hayas venido!","\"Welcome! Come in. It's so good that you came!\""],
      ["—Gracias por invitarme. Esto es para ti.","\"Thanks for inviting me. This is for you.\""],
      ["En la puerta, Yuna se quita los zapatos, como en Corea.","At the door, Yuna takes off her shoes, like in Korea."],
      ["Marta la mira sorprendida, y después se quita los suyos.","Marta looks at her in surprise, and then takes hers off."],
      ["—¡Qué casa tan bonita! ¿Te ayudo?","\"What a lovely house! Can I help you?\""],
      ["—Sí, puedes poner la mesa.","\"Yes, you can set the table.\""],
      ["Llegan más invitados, ven los zapatos y hacen lo mismo.","More guests arrive, see the shoes and do the same."],
      ["A las diez hay doce pares de zapatos en la entrada.","At ten there are twelve pairs of shoes at the entrance."],
      ["Todos cenan en calcetines: con rayas, con gatos, con agujeros.","Everyone has dinner in socks: with stripes, with cats, with holes."],
      ["—Desde hoy —dice Marta—, en esta casa siempre es así.","\"From today,\" says Marta, \"it's always like this in this house.\""]
    ],
    qs: [
      {"q":"Why does Yuna take off her shoes?","options":["It is the custom in Korea","They are wet","They hurt"]},
      {"q":"What does Yuna do to help?","options":["She sets the table","She cooks dinner","She cleans the floor"]},
      {"q":"Why do the other guests take off their shoes?","options":["They see the shoes at the door","There is a sign","Marta tells them to"]},
      {"q":"What does Marta decide at the end?","options":["To keep the new habit","To buy new socks","To invite fewer people"]}
    ],
    gap: ["flores","botas","cartas"],
    more: [["¿Dónde dejo el abrigo?","Where do I leave my coat?"],["Todo está delicioso.","Everything is delicious."],["¿Quieres algo de beber?","Do you want something to drink?"],["Se está haciendo tarde.","It's getting late."],["La próxima vez, en mi casa.","Next time, at my place."],["Siéntate donde quieras.","Sit wherever you like."]]
  },
  "p013": {
    title: "The last episode",
    text: [
      ["Pilar y Joan ven la misma serie cada noche.","Pilar and Joan watch the same series every night."],
      ["Tienen una regla: nadie ve un episodio sin el otro.","They have a rule: nobody watches an episode without the other."],
      ["El martes, Joan trabaja hasta tarde.","On Tuesday, Joan works late."],
      ["Pilar mira el sofá, mira la tele y piensa: \"Solo cinco minutos\".","Pilar looks at the sofa, looks at the TV and thinks: \"Just five minutes.\""],
      ["Cuando Joan llega, ella ya sabe quién es el asesino.","When Joan arrives, she already knows who the killer is."],
      ["—¿Vemos el último episodio? —pregunta él.","\"Shall we watch the last episode?\" he asks."],
      ["Pilar intenta parecer sorprendida, pero abre mucho los ojos antes de cada escena.","Pilar tries to look surprised, but opens her eyes wide before every scene."],
      ["—Al final resulta que el médico… —empieza Joan.","\"In the end it turns out the doctor…\" Joan begins."],
      ["—¡No me digas el final! —dice ella. Entonces se calla.","\"Don't tell me the ending!\" she says. Then she goes quiet."],
      ["—¿Cómo sabes tú el final?","\"How do you know the ending?\""],
      ["Los dos se miran y empiezan a reír.","They look at each other and start laughing."],
      ["Joan también lo había visto, solo, en el tren.","Joan had watched it too, alone, on the train."]
    ],
    qs: [
      {"q":"What is their rule?","options":["They must watch together","They watch one episode a week","They can't talk during it"]},
      {"q":"Why does Pilar break the rule?","options":["Joan is late from work","She doesn't like Joan","She is ill"]},
      {"q":"What shows that Pilar has already seen it?","options":["She reacts before each scene","She falls asleep","She says the killer's name"]},
      {"q":"Where did Joan watch the episode?","options":["On the train","At the office","At a friend's house"]}
    ],
    gap: ["regla","casa","novela"],
    more: [["¿Quién es el actor principal?","Who is the main actor?"],["La película dura dos horas.","The film lasts two hours."],["Me aburrí un poco.","I got a bit bored."],["¿Está en español con subtítulos?","Is it in Spanish with subtitles?"],["El libro es mejor que la película.","The book is better than the film."],["Lloré al final.","I cried at the end."]]
  },
  "p014": {
    title: "The song on the bus",
    text: [
      ["Cada mañana, Andrea escucha música en el autobús.","Every morning, Andrea listens to music on the bus."],
      ["Siempre lleva los auriculares puestos y no habla con nadie.","She always has her headphones on and doesn't talk to anyone."],
      ["Un día se quedan sin batería y oye al conductor.","One day they run out of battery and she hears the driver."],
      ["Está cantando una canción antigua, muy bajito.","He is singing an old song, very quietly."],
      ["Andrea la conoce: su madre la cantaba en la cocina.","Andrea knows it: her mother used to sing it in the kitchen."],
      ["—Me encanta esta canción —dice—. ¿Quién canta?","\"I love this song,\" she says. \"Who's singing?\""],
      ["—¿En la radio? Nadie. Es mía.","\"On the radio? Nobody. It's mine.\""],
      ["El conductor cuenta que tuvo un grupo hace cuarenta años.","The driver says he had a band forty years ago."],
      ["Tocaron en muchos pueblos, pero nunca grabaron un disco.","They played in many towns, but never made a record."],
      ["Esa tarde, Andrea llama a su madre y canta la primera línea.","That afternoon, Andrea calls her mother and sings the first line."],
      ["Al otro lado del teléfono hay un silencio largo.","On the other end of the phone there is a long silence."],
      ["—¿Dónde has oído eso? —pregunta su madre—. Yo tocaba la guitarra en ese grupo.","\"Where did you hear that?\" asks her mother. \"I played the guitar in that band.\""]
    ],
    qs: [
      {"q":"Why does Andrea hear the driver?","options":["Her headphones have no battery","He speaks to her","She sits near him every day"]},
      {"q":"How does Andrea know the song?","options":["Her mother used to sing it","It is on the radio","She has the record"]},
      {"q":"What do we learn about the band?","options":["It never made a record","It was very famous","It still plays"]},
      {"q":"What is the surprise at the end?","options":["Her mother was in the band","The driver is her father","The song is new"]}
    ],
    gap: ["guitarra","radio","comida"],
    more: [["¿Tocas algún instrumento?","Do you play an instrument?"],["Sube el volumen, por favor.","Turn up the volume, please."],["No me gusta el jazz.","I don't like jazz."],["Esta canción me pone triste.","This song makes me sad."],["El concierto es el sábado.","The concert is on Saturday."],["Canto en la ducha.","I sing in the shower."]]
  },
  "p015": {
    title: "One umbrella",
    text: [
      ["Por la mañana hace sol y Elisa sale sin chaqueta.","In the morning it's sunny and Elisa goes out without a jacket."],
      ["—Va a llover —dice el portero, como todos los días.","\"It's going to rain,\" says the doorman, as he does every day."],
      ["Nunca llueve cuando él lo dice, así que Elisa no hace caso.","It never rains when he says so, so Elisa takes no notice."],
      ["A las cinco, el cielo está negro.","At five, the sky is black."],
      ["—No tengo paraguas —piensa en la puerta de la oficina.","\"I don't have an umbrella,\" she thinks at the office door."],
      ["A su lado, un hombre abre uno enorme, de colores.","Next to her, a man opens a huge, colourful one."],
      ["—¡Vaya tiempo! ¿Vas hacia el metro?","\"What weather! Are you going to the metro?\""],
      ["Caminan juntos y hablan del verano, del frío y de su ciudad.","They walk together and talk about summer, the cold and their city."],
      ["En el metro se despiden sin decir sus nombres.","At the metro they say goodbye without giving their names."],
      ["Al día siguiente hace un sol perfecto.","The next day there is perfect sunshine."],
      ["Elisa sale de la oficina con un paraguas, por si acaso.","Elisa leaves the office with an umbrella, just in case."],
      ["En la puerta, el hombre también espera con el suyo.","At the door, the man is waiting with his too."]
    ],
    qs: [
      {"q":"Why doesn't Elisa listen to the doorman?","options":["He is usually wrong","She doesn't hear him","She doesn't like him"]},
      {"q":"What happens at five?","options":["It is about to rain","The sun comes out","It snows"]},
      {"q":"What do they forget to do?","options":["Tell each other their names","Close the umbrella","Take the metro"]},
      {"q":"Why do they both bring umbrellas the next day?","options":["They hope to meet again","It is raining","The doorman gave them"]}
    ],
    gap: ["negro","azul","verde"],
    more: [["Hace mucho viento.","It's very windy."],["Mañana va a nevar.","It's going to snow tomorrow."],["Me encanta el otoño.","I love autumn."],["Está nublado.","It's cloudy."],["Lleva una chaqueta.","Take a jacket."],["Aquí llueve mucho en abril.","It rains a lot here in April."]]
  },
  "p016": {
    title: "Good news, bad face",
    text: [
      ["Dani entra en casa muy serio y se sienta sin hablar.","Dani comes home very serious and sits down without speaking."],
      ["—Te veo muy serio. ¿Estás bien? —pregunta su hermana.","\"You look very serious. Are you OK?\" asks his sister."],
      ["—Estoy un poco preocupado. Ha llegado esta carta.","\"I'm a bit worried. This letter has come.\""],
      ["—¿Es del examen?","\"Is it about the exam?\""],
      ["—Sí. Creo que lo he hecho fatal. No quiero abrirla.","\"Yes. I think I did terribly. I don't want to open it.\""],
      ["—No te preocupes. La abro yo.","\"Don't worry. I'll open it.\""],
      ["Ella lee en silencio y pone una cara muy triste.","She reads in silence and makes a very sad face."],
      ["—¿Tan malo es? —pregunta Dani.","\"Is it that bad?\" asks Dani."],
      ["—Es horrible —dice—. Vas a tener que mudarte a Granada en septiembre.","\"It's horrible,\" she says. \"You're going to have to move to Granada in September.\""],
      ["—¿En serio? ¿He aprobado?","\"Really? I passed?\""],
      ["—¡Con la mejor nota de la clase!","\"With the best mark in the class!\""],
      ["—¡Estoy muy contento! —grita él, y le tira un cojín.","\"I'm so happy!\" he shouts, and throws a cushion at her."]
    ],
    qs: [
      {"q":"What is in the letter?","options":["An exam result","A bill","An invitation"]},
      {"q":"Why does the sister look sad?","options":["She is joking","He failed","She is worried"]},
      {"q":"What does moving to Granada mean?","options":["He passed the exam","He lost his job","He needs a new school"]},
      {"q":"\"Fatal\" here means…","options":["terribly","deadly","quickly"]}
    ],
    gap: ["carta","puerta","tarta"],
    more: [["Estoy nerviosa por el examen.","I'm nervous about the exam."],["¡Qué sorpresa!","What a surprise!"],["Me alegro mucho por ti.","I'm very happy for you."],["Hoy estoy de mal humor.","I'm in a bad mood today."],["¿Por qué lloras?","Why are you crying?"],["Todo va a salir bien.","Everything will be fine."]]
  },
  "p017": {
    title: "The perfect flat",
    text: [
      ["Raquel y Hugo buscan piso y hoy visitan el número doce.","Raquel and Hugo are looking for a flat and today they're visiting number twelve."],
      ["—¿Qué te parece este piso? —pregunta ella.","\"What do you think of this flat?\" she asks."],
      ["—Creo que está bien. Tiene mucha luz.","\"I think it's good. It has lots of light.\""],
      ["—Pero la cocina es pequeña.","\"But the kitchen is small.\""],
      ["—Depende. Para una persona es perfecta.","\"It depends. For one person it's perfect.\""],
      ["—Somos dos, Hugo.","\"There are two of us, Hugo.\""],
      ["—Tienes razón. ¿Y si cocinamos por turnos?","\"You're right. What if we cook in turns?\""],
      ["El vendedor sonríe: —Muchas parejas discuten aquí, y luego compran.","The estate agent smiles: \"Many couples argue here, and then they buy.\""],
      ["—¿Siempre? —pregunta Raquel.","\"Always?\" asks Raquel."],
      ["—No siempre. Algunas se separan.","\"Not always. Some split up.\""],
      ["Raquel y Hugo se miran, y luego miran el precio.","Raquel and Hugo look at each other, and then at the price."],
      ["—En una cosa estamos de acuerdo —dicen los dos—: ¡es demasiado caro!","\"We agree on one thing,\" they both say: \"it's too expensive!\""]
    ],
    qs: [
      {"q":"How many flats have they probably seen?","options":["About eleven others","None","Two"]},
      {"q":"What does Hugo like about the flat?","options":["The light","The kitchen","The price"]},
      {"q":"What does Raquel think is a problem?","options":["The small kitchen","The noise","The neighbours"]},
      {"q":"What do they agree on?","options":["The price is too high","They want to buy it","They should split up"]}
    ],
    gap: ["luz","sal","nieve"],
    more: [["En mi opinión, es un error.","In my opinion, it's a mistake."],["No lo veo claro.","I'm not convinced."],["Yo pienso lo contrario.","I think the opposite."],["Puede ser.","It could be."],["Prefiero vivir en el centro.","I prefer living in the centre."],["¿Tú qué harías?","What would you do?"]]
  },
  "p018": {
    title: "The wrong exit",
    text: [
      ["Kim queda con Álvaro por teléfono, pero hay mucho ruido.","Kim is arranging to meet Álvaro on the phone, but it's very noisy."],
      ["—Quedamos en la salida del metro —dice él.","\"Let's meet at the metro exit,\" he says."],
      ["—¿Puedes repetir? ¿En la comida?","\"Can you repeat that? At lunch?\""],
      ["—No, en la sa-li-da. Donde sales.","\"No, at the ex-it. Where you come out.\""],
      ["—Ah, vale. ¿Es correcto: metro Sol, a las seis?","\"Ah, OK. Is that right: Sol metro, at six?\""],
      ["—Eso es. ¡Pan comido!","\"That's it. Piece of cake!\""],
      ["Kim no conoce esa expresión, pero no pregunta nada.","Kim doesn't know that expression, but doesn't ask."],
      ["A las seis, Álvaro espera en la salida del metro.","At six, Álvaro is waiting at the metro exit."],
      ["Kim llega con una barra de pan debajo del brazo, medio comida.","Kim arrives with a loaf of bread under one arm, half eaten."],
      ["—¿Y ese pan? —pregunta Álvaro.","\"What's with the bread?\" asks Álvaro."],
      ["—Dijiste \"pan comido\". ¡Pensé que teníamos que traer pan!","\"You said 'eaten bread'. I thought we had to bring bread!\""],
      ["Se ríen tanto que la gente los mira, y meriendan allí mismo.","They laugh so much that people stare, and they have a snack right there."]
    ],
    qs: [
      {"q":"Why doesn't Kim understand at first?","options":["It is noisy","Álvaro speaks English","The phone is broken"]},
      {"q":"What does \"pan comido\" really mean?","options":["Something very easy","Bread for lunch","A meeting place"]},
      {"q":"What mistake does Kim make?","options":["Taking the expression literally","Going to the wrong station","Arriving late"]},
      {"q":"What should Kim have done?","options":["Ask what it means","Bring more bread","Call again at six"]}
    ],
    gap: ["ruido","trabajo","sueño"],
    more: [["Habla más alto, por favor.","Speak louder, please."],["¿Cómo se escribe?","How do you spell it?"],["No conozco esa palabra.","I don't know that word."],["¿Me lo escribes aquí?","Can you write it here for me?"],["Casi lo entiendo todo.","I understand almost everything."],["¿Puedes poner un ejemplo?","Can you give an example?"]]
  },
  "p019": {
    title: "Just a little shorter",
    text: [
      ["Esteban lleva el mismo corte de pelo desde hace diez años.","Esteban has had the same haircut for ten years."],
      ["Hoy su peluquero está de vacaciones y hay una chica nueva.","Today his hairdresser is on holiday and there's a new girl."],
      ["—¿Tienes alguna idea? —pregunta ella.","\"Do you have anything in mind?\" she asks."],
      ["—Como en esta foto. No muy corto, por favor.","\"Like in this photo. Not too short, please.\""],
      ["Ella mira la foto: es del propio Esteban, de hace diez años.","She looks at the photo: it's Esteban himself, ten years ago."],
      ["—¿Me dejas probar una cosa?","\"Will you let me try something?\""],
      ["Esteban cierra los ojos y oye las tijeras durante media hora.","Esteban closes his eyes and hears the scissors for half an hour."],
      ["—Ya está. ¿Qué tal? ¿Te gusta?","\"Done. So? Do you like it?\""],
      ["Abre un ojo, luego el otro. En el espejo hay otra persona.","He opens one eye, then the other. In the mirror there's another person."],
      ["—¡Me encanta! —dice, y no puede dejar de mirarse.","\"I love it!\" he says, and can't stop looking at himself."],
      ["En casa, su perro ladra y no lo deja entrar.","At home, his dog barks and won't let him in."],
      ["Su mujer tarda tres minutos en decir: —¿Dónde has estado estos diez años?","His wife takes three minutes to say: \"Where have you been these ten years?\""]
    ],
    qs: [
      {"q":"Why is there a new hairdresser?","options":["The usual one is on holiday","The usual one is ill","It is a new shop"]},
      {"q":"Who is in the photo?","options":["Esteban","A famous actor","His brother"]},
      {"q":"Why does the dog bark?","options":["It doesn't recognise him","It is hungry","It hears the scissors"]},
      {"q":"What does his wife think of the haircut?","options":["She likes it a lot","She hates it","She doesn't notice"]}
    ],
    gap: ["espejo","cuadro","libro"],
    more: [["Solo las puntas, por favor.","Just the ends, please."],["Quiero cambiar de color.","I want to change the colour."],["¿Me lavas el pelo?","Will you wash my hair?"],["Un poco más corto por detrás.","A bit shorter at the back."],["¿Tengo que pedir cita?","Do I need an appointment?"],["Hoy no quiero flequillo.","I don't want a fringe today."]]
  },
  "p020": {
    title: "Cold shower",
    text: [
      ["Es enero y no hay agua caliente en el piso de Mina.","It's January and there's no hot water in Mina's flat."],
      ["Llama al dueño: —Hola, no hay agua caliente. ¿Puede venir hoy?","She calls the owner: \"Hello, there's no hot water. Can you come today?\""],
      ["—Mañana mando a un técnico.","\"I'll send a technician tomorrow.\""],
      ["—¿Y quién paga?","\"And who pays?\""],
      ["—Yo, claro. Es mi piso.","\"I do, of course. It's my flat.\""],
      ["Al día siguiente llega el técnico con una caja enorme.","The next day the technician arrives with a huge box."],
      ["Trabaja una hora, hace mucho ruido y bebe dos cafés.","He works for an hour, makes a lot of noise and drinks two coffees."],
      ["Por fin sale del baño: —Ya funciona.","At last he comes out of the bathroom: \"It works now.\""],
      ["—¿Qué era?","\"What was it?\""],
      ["El hombre duda un poco.","The man hesitates a little."],
      ["—Había un botón. Decía \"verano\". Lo he puesto en \"invierno\".","\"There was a button. It said 'summer'. I've set it to 'winter'.\""],
      ["Mina se ducha durante cuarenta minutos y promete leer las instrucciones.","Mina showers for forty minutes and promises to read the instructions."]
    ],
    qs: [
      {"q":"What is the problem?","options":["There is no hot water","There is no light","The door won't open"]},
      {"q":"Who pays for the visit?","options":["The owner","Mina","The technician"]},
      {"q":"What was the cause?","options":["A button in the wrong position","A broken pipe","An old box"]},
      {"q":"Why does the technician hesitate?","options":["The solution was very simple","He didn't fix it","He wants more coffee"]}
    ],
    gap: ["botón","gato","cuadro"],
    more: [["La luz no funciona.","The light isn't working."],["Hay agua en el suelo.","There's water on the floor."],["La ventana no se cierra.","The window won't close."],["¿Cuándo viene el técnico?","When is the technician coming?"],["Los vecinos hacen ruido.","The neighbours are noisy."],["El alquiler incluye el agua.","The rent includes water."]]
  },
  "p021": {
    title: "A box for grandma",
    text: [
      ["Hana quiere enviar una caja a su abuela, que vive en Busan.","Hana wants to send a box to her grandmother, who lives in Busan."],
      ["Dentro hay chocolate, una bufanda y muchas fotos.","Inside there is chocolate, a scarf and lots of photos."],
      ["—Quiero enviar esto a Corea. ¿Cuánto tarda?","\"I want to send this to Korea. How long does it take?\""],
      ["—Por avión, una semana. ¿Dónde está la dirección?","\"By air, a week. Where is the address?\""],
      ["Hana escribe la dirección, firma y paga veintidós euros.","Hana writes the address, signs and pays twenty-two euros."],
      ["Una semana después, recibe un aviso de correos.","A week later, she gets a notice from the post office."],
      ["—Vengo a recoger un paquete —dice.","\"I'm here to pick up a parcel,\" she says."],
      ["El empleado trae una caja que ella conoce muy bien.","The employee brings a box she knows very well."],
      ["¡Es la suya! Había escrito su propia dirección.","It's hers! She had written her own address."],
      ["En casa abre la caja, triste, y come un poco de chocolate.","At home she opens the box, sad, and eats a little chocolate."],
      ["Entonces tiene una idea mejor y mira los precios de los vuelos.","Then she has a better idea and looks at flight prices."],
      ["En abril, Hana entrega el paquete en persona.","In April, Hana delivers the parcel in person."]
    ],
    qs: [
      {"q":"Who is the box for?","options":["Her grandmother","Her sister","A friend in Spain"]},
      {"q":"Why does the box come back?","options":["She wrote the wrong address","She didn't pay enough","Nobody was home"]},
      {"q":"How does Hana finally deliver it?","options":["She flies to Korea","She sends it by ship","Her friend takes it"]},
      {"q":"\"En persona\" means…","options":["herself, face to face","by post","very quickly"]}
    ],
    gap: ["bufanda","silla","tarjeta"],
    more: [["Quiero un sello, por favor.","I want a stamp, please."],["¿Cuánto pesa la caja?","How much does the box weigh?"],["Es un regalo muy frágil.","It's a very fragile gift."],["El paquete no ha llegado.","The parcel hasn't arrived."],["Escriba su nombre aquí.","Write your name here."],["¿Está abierto el sábado?","Are you open on Saturday?"]]
  },
  "p022": {
    title: "A pinch of salt",
    text: [
      ["Bea y su compañero Theo cocinan juntos los miércoles.","Bea and her flatmate Theo cook together on Wednesdays."],
      ["Hoy hacen la tortilla de la abuela de Bea.","Today they're making Bea's grandmother's tortilla."],
      ["—¿Cómo se hace? —pregunta Theo.","\"How do you make it?\" asks Theo."],
      ["—Patatas, huevos, cebolla y mucha paciencia.","\"Potatoes, eggs, onion and a lot of patience.\""],
      ["Theo prueba las patatas: —Falta sal.","Theo tastes the potatoes: \"It needs salt.\""],
      ["Bea pone sal. Theo no la ve y pone más.","Bea adds salt. Theo doesn't see her and adds more."],
      ["Luego la abuela llama por vídeo: —¿Habéis puesto sal?","Then the grandmother video calls: \"Have you put salt in?\""],
      ["—¡Uy, no me acuerdo! —dice Bea, y pone un poco más.","\"Oops, I don't remember!\" says Bea, and adds a bit more."],
      ["Por fin se sientan a la mesa. La tortilla es preciosa, alta y dorada.","At last they sit down at the table. The tortilla is beautiful, tall and golden."],
      ["—Prueba, ¿qué tal está?","\"Try it, how is it?\""],
      ["Theo mastica despacio y bebe un vaso de agua. Y otro.","Theo chews slowly and drinks a glass of water. And another."],
      ["—Está… muy de mar —dice al fin.","\"It's… very much like the sea,\" he says at last."]
    ],
    qs: [
      {"q":"What are they cooking?","options":["A potato tortilla","A fish soup","A cake"]},
      {"q":"How many times do they add salt?","options":["Three","One","None"]},
      {"q":"Why does Theo drink so much water?","options":["The tortilla is too salty","It is spicy","It is very hot in the kitchen"]},
      {"q":"\"Está muy de mar\" is a polite way to say…","options":["it is too salty","it has fish in it","it is delicious"]}
    ],
    gap: ["paciencia","leche","suerte"],
    more: [["Corta la cebolla muy fina.","Cut the onion very finely."],["El horno está caliente.","The oven is hot."],["Faltan dos huevos.","We're two eggs short."],["¿Dónde está el aceite?","Where is the oil?"],["Huele muy bien.","It smells very good."],["¿Me pasas el plato?","Can you pass me the plate?"]]
  },
  "p023": {
    title: "The same book",
    text: [
      ["En la fiesta de Marta, Joel no conoce a nadie.","At Marta's party, Joel doesn't know anyone."],
      ["Se queda en la cocina, al lado de las aceitunas.","He stays in the kitchen, next to the olives."],
      ["Una chica entra y también va directa a las aceitunas.","A girl comes in and also goes straight to the olives."],
      ["—Está muy bien este sitio, ¿no? —dice ella.","\"This place is really nice, isn't it?\" she says."],
      ["—¿La cocina? Es la mejor habitación.","\"The kitchen? It's the best room.\""],
      ["Se llama Aina y lleva un mes en España.","Her name is Aina and she has been in Spain for a month."],
      ["A los dos les gusta viajar, el silencio y las aceitunas negras.","They both like travelling, silence and black olives."],
      ["—¡Tenemos mucho en común! —dice Joel.","\"We have a lot in common!\" says Joel."],
      ["Aina saca un libro del bolso: —Lo traigo para las fiestas aburridas.","Aina takes a book out of her bag: \"I bring it for boring parties.\""],
      ["Joel se ríe y saca el mismo libro del suyo.","Joel laughs and takes the same book out of his."],
      ["No bailan ni una canción. Leen juntos hasta las dos.","They don't dance to a single song. They read together until two."],
      ["—¿Me das tu número? —pregunta él. —Está en la página cien —dice ella.","\"Can you give me your number?\" he asks. \"It's on page one hundred,\" she says."]
    ],
    qs: [
      {"q":"Why does Joel stay in the kitchen?","options":["He doesn't know anyone","He is cooking","He is looking for a book"]},
      {"q":"How long has Aina been in Spain?","options":["A month","A year","A week"]},
      {"q":"What coincidence makes Joel laugh?","options":["They have the same book","They have the same name","They come from the same town"]},
      {"q":"What does Aina do at the end?","options":["She has written her number in the book","She refuses to give it","She asks him to dance"]}
    ],
    gap: ["silencio","fútbol","ruido"],
    more: [["¿De qué conoces a Marta?","How do you know Marta?"],["¿Qué música escuchas?","What music do you listen to?"],["Me suena tu cara.","Your face looks familiar."],["Es mi primera vez aquí.","It's my first time here."],["¿Te apetece dar una vuelta?","Do you fancy going for a walk?"],["Te escribo mañana.","I'll write to you tomorrow."]]
  },
  "p024": {
    title: "The photo from 1998",
    text: [
      ["Ayer, Rubén encontró una foto antigua en un cajón.","Yesterday, Rubén found an old photo in a drawer."],
      ["En la foto hay cinco niños con una pelota rota.","In the photo there are five children with a broken ball."],
      ["—De niño jugaba al fútbol todos los días —cuenta a su hija.","\"As a child I used to play football every day,\" he tells his daughter."],
      ["—¿Quién es este? —pregunta ella.","\"Who is this?\" she asks."],
      ["—Es Quique. Era mi mejor amigo. Se fue a Barcelona.","\"It's Quique. He was my best friend. He moved to Barcelona.\""],
      ["—¿Y no lo has visto más?","\"And you haven't seen him again?\""],
      ["—No, nunca.","\"No, never.\""],
      ["La niña hace una foto de la foto y la publica en internet.","The girl takes a photo of the photo and posts it online."],
      ["A la mañana siguiente hay trescientos comentarios.","The next morning there are three hundred comments."],
      ["Uno dice: \"Yo tengo la pelota\".","One says: \"I have the ball.\""],
      ["El sábado fueron juntos a Barcelona.","On Saturday they went to Barcelona together."],
      ["Quique abrió la puerta con la pelota en la mano y dijo: —Te toca.","Quique opened the door with the ball in his hand and said: \"Your turn.\""]
    ],
    qs: [
      {"q":"What did Rubén find?","options":["An old photo","A ball","A letter"]},
      {"q":"Who helped to find Quique?","options":["Rubén's daughter","A neighbour","The police"]},
      {"q":"How did they find him?","options":["Through a post on the internet","By phone book","By chance in Barcelona"]},
      {"q":"What does \"Te toca\" suggest?","options":["They will continue the game","He is angry","He wants the photo"]}
    ],
    gap: ["cajón","barco","jardín"],
    more: [["Antes vivía en un pueblo.","I used to live in a village."],["Anoche dormí muy mal.","I slept very badly last night."],["Aprendí a nadar a los seis años.","I learned to swim at six."],["El año pasado cambié de casa.","I moved house last year."],["¿Dónde naciste?","Where were you born?"],["Fue un día inolvidable.","It was an unforgettable day."]]
  },
  "p025": {
    title: "A letter to myself",
    text: [
      ["El uno de enero, Nadia escribe una carta para ella misma.","On the first of January, Nadia writes a letter to herself."],
      ["\"Quiero hablar mejor español. Este año voy a España\".","\"I want to speak better Spanish. I'm going to Spain this year.\""],
      ["Cierra el sobre y escribe: \"Abrir en diciembre\".","She closes the envelope and writes: \"Open in December\"."],
      ["En enero practica una hora cada día.","In January she practises an hour every day."],
      ["En marzo, diez minutos. En mayo, a veces.","In March, ten minutes. In May, sometimes."],
      ["En julio encuentra el sobre debajo de una revista y se siente mal.","In July she finds the envelope under a magazine and feels bad."],
      ["No espera a diciembre: lo abre.","She doesn't wait for December: she opens it."],
      ["Al final de la carta hay una línea que no recordaba.","At the end of the letter there's a line she didn't remember."],
      ["\"Si has parado, no pasa nada. Empieza hoy, con cinco minutos\".","\"If you've stopped, that's fine. Start today, with five minutes.\""],
      ["Nadia se ríe: se conoce muy bien.","Nadia laughs: she knows herself very well."],
      ["En diciembre está en Madrid, y pide un café sin mirar el móvil.","In December she's in Madrid, and orders a coffee without looking at her phone."],
      ["Después compra un sobre nuevo.","Then she buys a new envelope."]
    ],
    qs: [
      {"q":"When does Nadia plan to open the letter?","options":["In December","In July","In March"]},
      {"q":"What happens to her practice over the months?","options":["She does less and less","She does more and more","It stays the same"]},
      {"q":"What does the forgotten line tell her?","options":["Start again with a little","Give up","Buy a ticket now"]},
      {"q":"Why does she buy a new envelope?","options":["To write another letter","To send a postcard","To keep her ticket"]}
    ],
    gap: ["línea","casa","puerta"],
    more: [["Este verano voy a viajar.","I'm going to travel this summer."],["Quiero ahorrar un poco.","I want to save a little."],["Algún día viviré en España.","Some day I will live in Spain."],["Voy a dejar el azúcar.","I'm going to give up sugar."],["Mi sueño es abrir un café.","My dream is to open a café."],["El lunes empiezo un curso.","I'm starting a course on Monday."]]
  },
  "p026": {
    title: "Half and half",
    text: [
      ["En la mesa hay un reloj de cocina: quince minutos en español, quince en coreano.","On the table there's a kitchen timer: fifteen minutes in Spanish, fifteen in Korean."],
      ["Jisu y Mateo hacen intercambio todos los martes.","Jisu and Mateo do a language exchange every Tuesday."],
      ["—Corrígeme, por favor —dice siempre Jisu.","\"Correct me, please,\" Jisu always says."],
      ["—Yo me pongo nervioso al hablar coreano —confiesa Mateo.","\"I get nervous when I speak Korean,\" Mateo confesses."],
      ["—Tranquilo, hablas muy bien.","\"Don't worry, you speak very well.\""],
      ["Hoy Mateo quiere decir que tiene hambre, pero se equivoca de palabra.","Today Mateo wants to say he's hungry, but he uses the wrong word."],
      ["En coreano acaba de decir: \"Soy un barco\".","In Korean he has just said: \"I'm a boat.\""],
      ["Jisu ríe hasta llorar.","Jisu laughs until she cries."],
      ["—Pues ayer yo dije \"estoy embarazada\" en la oficina —cuenta ella—. ¡Quería decir \"avergonzada\"!","\"Well, yesterday I said 'I'm pregnant' at the office,\" she says. \"I meant 'embarrassed'!\""],
      ["Suena el reloj, pero ninguno de los dos lo oye.","The timer rings, but neither of them hears it."],
      ["Ya no saben en qué idioma están hablando.","They no longer know which language they're speaking."],
      ["Desde ese día, cuando Mateo tiene hambre, dice que es un barco.","Since that day, when Mateo is hungry, he says he's a boat."]
    ],
    qs: [
      {"q":"What is the timer for?","options":["Sharing time between two languages","Cooking dinner","Timing an exam"]},
      {"q":"What did Mateo want to say?","options":["That he was hungry","That he had a boat","That he was nervous"]},
      {"q":"What does \"embarazada\" really mean?","options":["Pregnant","Embarrassed","Tired"]},
      {"q":"What does the story show?","options":["Mistakes can bring people closer","You shouldn't speak at work","Korean is easier than Spanish"]}
    ],
    gap: ["idioma","hotel","coche"],
    more: [["¿Cuántos idiomas hablas?","How many languages do you speak?"],["Tu pronunciación es muy clara.","Your pronunciation is very clear."],["Hablamos quince minutos cada uno.","We speak for fifteen minutes each."],["Esa palabra es difícil.","That word is difficult."],["¿Lo he dicho bien?","Did I say it right?"],["Quedamos los martes.","We meet on Tuesdays."]]
  },
  "p027": {
    title: "Coco makes friends",
    text: [
      ["Coco es un perro pequeño que saluda a todo el mundo.","Coco is a small dog who greets everybody."],
      ["Su dueño, Samuel, es muy tímido y no saluda a nadie.","His owner, Samuel, is very shy and doesn't greet anybody."],
      ["Una tarde, Coco corre hacia una chica que lee en el parque.","One afternoon, Coco runs towards a girl who is reading in the park."],
      ["—¡Perdona! Se llama Coco y es muy bueno.","\"Sorry! His name is Coco and he's very good.\""],
      ["—¿Puedo tocar al perro? —pregunta ella—. Yo también tengo perro.","\"Can I touch the dog?\" she asks. \"I have a dog too.\""],
      ["—¿Cuántos años tiene?","\"How old is it?\""],
      ["—Tiene catorce. Ya no corre, pero le encanta mirar a los demás.","\"Fourteen. She doesn't run any more, but she loves watching the others.\""],
      ["Debajo del banco duerme una perra blanca, Luna.","A white dog, Luna, is sleeping under the bench."],
      ["Coco se tumba a su lado, en silencio, por primera vez en su vida.","Coco lies down beside her, quietly, for the first time in his life."],
      ["Desde entonces, Samuel pasea al perro dos veces al día, siempre por el mismo camino.","Since then, Samuel walks the dog twice a day, always the same way."],
      ["—Es Coco quien quiere venir —dice.","\"It's Coco who wants to come,\" he says."],
      ["La chica sonríe. Coco también.","The girl smiles. So does Coco."]
    ],
    qs: [
      {"q":"How are Coco and Samuel different?","options":["Coco is friendly and Samuel is shy","Coco is old and Samuel is young","Coco is quiet and Samuel is loud"]},
      {"q":"What do we know about Luna?","options":["She is old and calm","She is a puppy","She runs a lot"]},
      {"q":"What is unusual about Coco with Luna?","options":["He is quiet","He barks","He runs away"]},
      {"q":"Why does Samuel really go the same way?","options":["He wants to see the girl","It is shorter","Coco is ill"]}
    ],
    gap: ["banco","coche","tejado"],
    more: [["¿Es macho o hembra?","Is it male or female?"],["Mi perro tiene miedo al agua.","My dog is afraid of water."],["No le des comida, por favor.","Don't give him food, please."],["Los gatos duermen todo el día.","Cats sleep all day."],["Siéntate, Coco.","Sit, Coco."],["Lo adoptamos hace un año.","We adopted him a year ago."]]
  },
  "p028": {
    title: "One day without a phone",
    text: [
      ["Ayer se cayó el móvil de Bruno y la pantalla está rota.","Yesterday Bruno's phone fell and the screen is broken."],
      ["—Mi móvil no se enciende —dice en la tienda.","\"My phone won't turn on,\" he says in the shop."],
      ["—Déjelo aquí. Mañana está listo.","\"Leave it here. It'll be ready tomorrow.\""],
      ["¡Un día entero sin teléfono! Bruno sale a la calle y no sabe qué hacer con las manos.","A whole day without a phone! Bruno goes out into the street and doesn't know what to do with his hands."],
      ["En el autobús mira por la ventana y descubre un parque nuevo.","On the bus he looks out of the window and discovers a new park."],
      ["Pregunta la hora a un desconocido y acaban hablando de cine.","He asks a stranger the time and they end up talking about films."],
      ["Llega a casa de su madre sin avisar, porque no puede llamar.","He turns up at his mother's house without warning, because he can't call."],
      ["—¿Ha pasado algo? —pregunta ella, asustada.","\"Has something happened?\" she asks, frightened."],
      ["—No. Vengo a cenar.","\"No. I've come for dinner.\""],
      ["Hablan durante tres horas sin ninguna interrupción.","They talk for three hours without a single interruption."],
      ["Al día siguiente recoge el móvil: cuarenta y siete mensajes, ninguno importante.","The next day he picks up the phone: forty-seven messages, none of them important."],
      ["—La batería dura muy poco —avisa el técnico. —Mejor —dice Bruno.","\"The battery lasts very little,\" warns the technician. \"All the better,\" says Bruno."]
    ],
    qs: [
      {"q":"What is wrong with the phone?","options":["It fell and won't turn on","It was stolen","It is too old to repair"]},
      {"q":"Why does he visit his mother without warning?","options":["He can't call her","He wants to scare her","It is her birthday"]},
      {"q":"Why does Bruno say \"Mejor\"?","options":["He enjoyed the day without a phone","He wants a new phone","He didn't understand"]},
      {"q":"What did he discover from the bus?","options":["A new park","A cinema","A phone shop"]}
    ],
    gap: ["ventana","puerta","pared"],
    more: [["Mi móvil va muy lento.","My phone is very slow."],["¿Cuánto cuesta la reparación?","How much does the repair cost?"],["No tengo cobertura.","I don't have any signal."],["He olvidado la contraseña.","I've forgotten the password."],["Tengo una copia de las fotos.","I have a copy of the photos."],["¿Merece la pena arreglarlo?","Is it worth fixing?"]]
  },
  "p029": {
    title: "The yellow shirt",
    text: [
      ["Su tía le regala a Leo una camisa amarilla con flores.","Leo's aunt gives him a yellow shirt with flowers."],
      ["Es un poco pequeña y, además, muy, muy amarilla.","It's a bit small and, besides, very, very yellow."],
      ["—Quiero cambiar esto —dice en la tienda—. Aquí tiene el ticket.","\"I want to exchange this,\" he says in the shop. \"Here's the receipt.\""],
      ["—¿Hay algún problema con la talla?","\"Is there a problem with the size?\""],
      ["—Sí… también con la talla.","\"Yes… with the size too.\""],
      ["La vendedora sonríe y saca una camisa azul muy elegante.","The shop assistant smiles and takes out a very elegant blue shirt."],
      ["Leo está feliz hasta que recuerda una cosa.","Leo is happy until he remembers something."],
      ["El domingo hay comida familiar y su tía va a estar allí.","On Sunday there's a family lunch and his aunt is going to be there."],
      ["Vuelve a la tienda corriendo: —¡Quiero la amarilla otra vez, pero más grande!","He runs back to the shop: \"I want the yellow one again, but bigger!\""],
      ["El domingo, Leo entra con las flores puestas.","On Sunday, Leo walks in wearing the flowers."],
      ["Su tía lo mira y se tapa la boca.","His aunt looks at him and covers her mouth."],
      ["—¡Leo! ¿Te gustó de verdad? Era una broma. ¡El regalo bueno está en el coche!","\"Leo! Did you really like it? It was a joke. The real present is in the car!\""]
    ],
    qs: [
      {"q":"What is Leo's real problem with the shirt?","options":["He doesn't like it","It has a hole","It is too expensive"]},
      {"q":"Why does he go back to the shop?","options":["His aunt will be at the lunch","He forgot his receipt","The blue one is too small"]},
      {"q":"Why did his aunt buy the shirt?","options":["As a joke","She loves yellow","It was cheap"]},
      {"q":"\"También con la talla\" suggests that…","options":["the size isn't the only problem","the size is perfect","he wants two shirts"]}
    ],
    gap: ["broma","tarta","carta"],
    more: [["¿Hasta cuándo puedo cambiarlo?","Until when can I exchange it?"],["No tengo el ticket.","I don't have the receipt."],["El color no me gusta.","I don't like the colour."],["¿Lo tiene en negro?","Do you have it in black?"],["Está sin usar.","It's unused."],["¿Hay rebajas esta semana?","Are there sales this week?"]]
  },
  "p030": {
    title: "Eighty candles",
    text: [
      ["Hoy el abuelo Paco cumple ochenta años.","Grandfather Paco turns eighty today."],
      ["—No quiero fiesta —dice siempre—. Es un día normal.","\"I don't want a party,\" he always says. \"It's a normal day.\""],
      ["Por la mañana nadie dice nada, ni su mujer ni sus hijos.","In the morning nobody says anything, not his wife or his children."],
      ["Paco finge que no le importa, pero mira el teléfono cada cinco minutos.","Paco pretends he doesn't care, but he looks at the phone every five minutes."],
      ["A las siete, su nieta le pide ayuda: —Abuelo, la luz del garaje no funciona.","At seven, his granddaughter asks for help: \"Grandpa, the garage light isn't working.\""],
      ["Baja despacio las escaleras y abre la puerta.","He goes slowly down the stairs and opens the door."],
      ["—¡Feliz cumpleaños! —gritan cuarenta personas.","\"Happy birthday!\" shout forty people."],
      ["Hay música, globos y una tarta con ochenta velas.","There's music, balloons and a cake with eighty candles."],
      ["—¡Sopla y pide un deseo! —dice la nieta.","\"Blow and make a wish!\" says his granddaughter."],
      ["Paco sopla una vez, dos veces, tres veces.","Paco blows once, twice, three times."],
      ["—¿Qué has pedido? —preguntan todos.","\"What did you wish for?\" everyone asks."],
      ["—Un día normal como este, cada año.","\"A normal day like this one, every year.\""]
    ],
    qs: [
      {"q":"What does Paco say he wants?","options":["No party","A big present","A trip"]},
      {"q":"What shows that he does care?","options":["He keeps checking the phone","He buys a cake","He cries"]},
      {"q":"How do they get him to the garage?","options":["They say the light is broken","They ask for a tool","They tell him about the party"]},
      {"q":"What is Paco's wish?","options":["To have a day like this every year","To be young again","To have no more parties"]}
    ],
    gap: ["velas","mesas","sillas"],
    more: [["¿Cuándo es tu cumpleaños?","When is your birthday?"],["Es una fiesta sorpresa.","It's a surprise party."],["¿Qué le regalamos?","What shall we give her?"],["Abre el regalo ya.","Open the present now."],["Cumplo años en mayo.","My birthday is in May."],["¡Que lo pases muy bien!","Have a great time!"]]
  }
};
