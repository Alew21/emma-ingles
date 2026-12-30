import type { RawWeek } from './types';
export const A1: RawWeek[] = [
{ title:'Preséntate', goal:'Saludar, decir quién eres y de dónde vienes.',
words:`hello|hola|Hello, I'm Ana.|Hola, soy Ana.
name|nombre|My name is Luis.|Mi nombre es Luis.
friend|amigo, amiga|She is my friend.|Ella es mi amiga.
teacher|profesor, profesora|Emma is my teacher.|Emma es mi profesora.
student|estudiante|I am a student.|Soy estudiante.
country|país|My country is beautiful.|Mi país es hermoso.
city|ciudad|This is a big city.|Esta es una ciudad grande.
happy|feliz|I'm happy today.|Estoy feliz hoy.
tired|cansado|He is tired.|Él está cansado.
ready|listo|Are you ready?|¿Estás listo?
nice|agradable|Nice to meet you.|Mucho gusto en conocerte.
please|por favor|Repeat, please.|Repite, por favor.
thanks|gracias|Thanks for your help.|Gracias por tu ayuda.
sorry|lo siento|Sorry, I'm late.|Lo siento, llego tarde.
where|dónde|Where are you from?|¿De dónde eres?
who|quién|Who is she?|¿Quién es ella?
here|aquí|I'm here.|Estoy aquí.
goodbye|adiós|Goodbye, see you tomorrow.|Adiós, nos vemos mañana.`,
grammar:{title:'El verbo to be',slides:[
{t:'Un verbo, dos significados',p:'En español separamos "ser" y "estar". En inglés los dos son un solo verbo: *to be*. Por eso *I am* puede ser "yo soy" o "yo estoy".',x:['I am a student.|Soy estudiante.','I am tired.|Estoy cansado.']},
{t:'Cambia según la persona',p:'Solo hay tres formas: *am* para *I*, *is* para *he, she, it*, y *are* para todos los demás. Al hablar casi siempre se acortan.',x:["I'm from Colombia.|Soy de Colombia.","She's my friend.|Ella es mi amiga.","They're here.|Ellos están aquí."]},
{t:'Negar y preguntar',p:'Para negar, agrega *not* después del verbo. Para preguntar, pon el verbo primero. Y nunca omitas el sujeto: "Es tarde" se dice *It is late*.',x:["He isn't ready.|Él no está listo.",'Are you a teacher?|¿Eres profesor?']}],
ex:`I ___ from Mexico.|am|is|are|Con I siempre va am.
She ___ my teacher.|is|are|am|He, she, it llevan is.
___ you ready?|Are|Is|Do|En preguntas el verbo to be va primero.
They ___ tired.|aren't|isn't|am not|They va con are; negado, aren't.
___ is late.|It|Is|The|En inglés el sujeto es obligatorio: It is late.
Where ___ he from?|is|are|does|He va con is, también en preguntas.`},
dialogue:{title:'El primer día',lines:`A|Hello! I'm Emma. What's your name?|¡Hola! Soy Emma. ¿Cómo te llamas?
B|Hi, Emma. My name is Sam.|Hola, Emma. Me llamo Sam.
A|Nice to meet you. Where are you from?|Mucho gusto. ¿De dónde eres?
B|I'm from Colombia. And you?|Soy de Colombia. ¿Y tú?
A|I'm from Canada. Are you a student?|Soy de Canadá. ¿Eres estudiante?
B|Yes, I am. Nice to meet you too.|Sí. Mucho gusto también.`,q:`¿De dónde es Emma?|Canadá|Colombia|Inglaterra
¿Qué es Sam?|Estudiante|Profesor|Doctor`},
sound:{title:'La H suena',tip:'La h de hello no es muda como en "hola". Suelta aire suave, como cuando empañas un vidrio. Es más suave que la j española.',pairs:['hello|hola','happy|feliz','here|aquí','who|quién']}},

{ title:'Tu día a día', goal:'Contar tu rutina y decir la hora.',
words:`wake up|despertarse|I wake up at six.|Me despierto a las seis.
get up|levantarse|She gets up early.|Ella se levanta temprano.
breakfast|desayuno|I have breakfast at home.|Desayuno en casa.
lunch|almuerzo|Lunch is at noon.|El almuerzo es al mediodía.
dinner|cena|We have dinner at eight.|Cenamos a las ocho.
work|trabajar|I work every day.|Trabajo todos los días.
study|estudiar|He studies at night.|Él estudia de noche.
sleep|dormir|I sleep eight hours.|Duermo ocho horas.
always|siempre|I always drink water.|Siempre tomo agua.
usually|usualmente|I usually walk to work.|Usualmente camino al trabajo.
never|nunca|She never eats meat.|Ella nunca come carne.
morning|mañana|Good morning, everyone.|Buenos días a todos.
night|noche|I read at night.|Leo de noche.
week|semana|I run twice a week.|Corro dos veces por semana.
early|temprano|It's too early.|Es demasiado temprano.
late|tarde|Don't be late.|No llegues tarde.
home|casa, hogar|I go home at five.|Voy a casa a las cinco.
clock|reloj de pared|Look at the clock.|Mira el reloj.`,
grammar:{title:'Presente simple',slides:[
{t:'Para lo que haces siempre',p:'El presente simple habla de hábitos y hechos. La buena noticia: el verbo casi no cambia. *I work, you work, we work, they work*.',x:['I work every day.|Trabajo todos los días.','We study English.|Estudiamos inglés.']},
{t:'La famosa S',p:'Solo con *he, she, it* el verbo lleva una *s* al final. Es el error más común de todos, incluso en gente avanzada. Si termina en consonante más y, cambia a *ies*.',x:['She works here.|Ella trabaja aquí.','He studies at night.|Él estudia de noche.']},
{t:'El ayudante do',p:'Para negar y preguntar necesitas un ayudante: *do*, o *does* con *he, she, it*. Cuando aparece *does*, la *s* del verbo desaparece, porque ya se fue al ayudante.',x:["I don't work today.|No trabajo hoy.",'Does she live here?|¿Ella vive aquí?']}],
ex:`She ___ at seven.|gets up|get up|getting up|Con she el verbo lleva s: gets.
I ___ coffee.|don't drink|doesn't drink|not drink|Con I el ayudante es don't.
___ he work here?|Does|Do|Is|Con he la pregunta usa does.
He doesn't ___ meat.|eat|eats|eating|Después de doesn't el verbo va sin s.
My sister ___ English.|studies|studys|study|Consonante más y cambia a ies.
I ___ late.|am never|never am|do never|Con to be, el adverbio va después del verbo.`},
dialogue:{title:'¿A qué hora te levantas?',lines:`A|What time do you get up?|¿A qué hora te levantas?
B|I usually get up at six.|Usualmente me levanto a las seis.
A|That's early! Do you have breakfast at home?|¡Qué temprano! ¿Desayunas en casa?
B|Yes, I always have breakfast with my family.|Sí, siempre desayuno con mi familia.
A|And what do you do at night?|¿Y qué haces en la noche?
B|I study English and go to bed at ten.|Estudio inglés y me acuesto a las diez.`,q:`¿A qué hora se levanta?|A las seis|A las ocho|A las diez
¿Qué hace en la noche?|Estudia inglés|Trabaja|Corre`},
sound:{title:'La S del final',tip:'La s final cambia: en works suena s, en goes suena z con vibración, y en watches agrega una sílaba, "iz". Pon la mano en la garganta para sentir la vibración.',pairs:['works|trabaja','goes|va','watches|mira','studies|estudia']}},

{ title:'Familia y casa', goal:'Hablar de tu familia y de lo que tienes.',
words:`mother|madre|My mother is a nurse.|Mi madre es enfermera.
father|padre|His father is tall.|Su padre es alto.
brother|hermano|I have two brothers.|Tengo dos hermanos.
sister|hermana|Her sister lives in Lima.|Su hermana vive en Lima.
parents|padres (papá y mamá)|My parents are at home.|Mis padres están en casa.
child|niño, niña|The child is asleep.|El niño está dormido.
children|niños, hijos|They have three children.|Ellos tienen tres hijos.
husband|esposo|Her husband is a cook.|Su esposo es cocinero.
wife|esposa|My wife speaks French.|Mi esposa habla francés.
kitchen|cocina|The kitchen is small.|La cocina es pequeña.
bedroom|dormitorio|My bedroom is upstairs.|Mi dormitorio está arriba.
bathroom|baño|Where is the bathroom?|¿Dónde está el baño?
window|ventana|Open the window, please.|Abre la ventana, por favor.
door|puerta|Close the door.|Cierra la puerta.
table|mesa|The keys are on the table.|Las llaves están en la mesa.
chair|silla|This chair is new.|Esta silla es nueva.
key|llave|I can't find my key.|No encuentro mi llave.
neighbor|vecino|Our neighbor is friendly.|Nuestro vecino es amable.`,
grammar:{title:'Posesión: my, his y el apóstrofo',slides:[
{t:'¿De quién es?',p:'Las palabras son *my, your, his, her, its, our, their*. No tienen plural: "mi hermano" y "mis hermanos" usan el mismo *my*.',x:['my brother, my brothers|mi hermano, mis hermanos','our house|nuestra casa']},
{t:'His o her',p:'El español usa "su" para todo. El inglés mira al dueño: *his* si el dueño es él, *her* si es ella. No importa qué objeto sea.',x:['Ana and her brother|Ana y su hermano','Luis and his sister|Luis y su hermana']},
{t:"La 's de posesión",p:"Olvida \"la casa de mi mamá\". En inglés va primero el dueño, luego apóstrofo y s, y luego la cosa: *my mother's house*.",x:["my mother's house|la casa de mi mamá","Pedro's car|el carro de Pedro"]}],
ex:`Maria and ___ husband.|her|his|your|La dueña es Maria, una mujer: her.
This is ___ car.|Pedro's|of Pedro|Pedros|El dueño va primero con 's.
Carlos loves ___ children.|his|her|your|El dueño es Carlos: his.
___ parents are here.|My|Mine|Mys|Antes de un sustantivo se usa my, sin plural.
We love ___ house.|our|us|ours|Our acompaña al sustantivo.
They have three ___.|children|childs|childrens|El plural de child es irregular: children.`},
dialogue:{title:'Una foto familiar',lines:`A|Who is this in the photo?|¿Quién es en la foto?
B|That's my sister, and this is her husband.|Es mi hermana, y este es su esposo.
A|Do they have children?|¿Tienen hijos?
B|Yes, they have two. Their son is five.|Sí, tienen dos. Su hijo tiene cinco años.
A|Is this your parents' house?|¿Esta es la casa de tus padres?
B|Yes, it is. The kitchen is my favorite place.|Sí. La cocina es mi lugar favorito.`,q:`¿Quién aparece en la foto?|Su hermana y el esposo|Sus padres|Sus vecinos
¿Cuántos hijos tienen?|Dos|Tres|Cinco`},
sound:{title:'TH suave: mother',tip:'Pon la punta de la lengua entre los dientes y haz vibrar la voz. Se parece a la d de "nada". No digas "moder" con d fuerte.',pairs:['mother|madre','father|padre','brother|hermano','this|este']}},

{ title:'Comida y compras', goal:'Pedir en un restaurante y preguntar precios.',
words:`water|agua|Can I have some water?|¿Me das agua?
bread|pan|I buy bread every day.|Compro pan todos los días.
rice|arroz|I love rice and beans.|Me encanta el arroz con frijoles.
chicken|pollo|The chicken is delicious.|El pollo está delicioso.
beef|carne de res|I don't eat beef.|No como carne de res.
vegetables|verduras|Eat your vegetables.|Come tus verduras.
fruit|fruta|This fruit is fresh.|Esta fruta es fresca.
egg|huevo|I want two eggs.|Quiero dos huevos.
menu|carta|Can I see the menu?|¿Puedo ver la carta?
bill|cuenta|The bill, please.|La cuenta, por favor.
hungry|con hambre|I'm hungry.|Tengo hambre.
thirsty|con sed|Are you thirsty?|¿Tienes sed?
cheap|barato|This store is cheap.|Esta tienda es barata.
expensive|caro|That's too expensive.|Eso es demasiado caro.
buy|comprar|I need to buy milk.|Necesito comprar leche.
sell|vender|Do you sell shoes?|¿Venden zapatos?
size|talla|What size are you?|¿Qué talla eres?
cash|efectivo|Can I pay in cash?|¿Puedo pagar en efectivo?`,
grammar:{title:'Some, any, much y many',slides:[
{t:'Lo que se cuenta y lo que no',p:'El inglés divide las cosas en dos: contables, como *an egg, two eggs*, y no contables, como *water, bread, money*. No se dice *two breads*.',x:['two eggs|dos huevos','some bread|algo de pan']},
{t:'Some y any',p:'Usa *some* en frases afirmativas y al pedir u ofrecer. Usa *any* en negaciones y en la mayoría de preguntas.',x:['I have some fruit.|Tengo algo de fruta.',"We don't have any milk.|No tenemos leche."]},
{t:'¿Cuánto? ¿Cuántos?',p:'*How many* es para lo que se cuenta. *How much* es para lo que no se cuenta, y también para precios.',x:['How many eggs do you want?|¿Cuántos huevos quieres?','How much is it?|¿Cuánto cuesta?']}],
ex:`How ___ is this shirt?|much|many|any|Para precios: how much.
How ___ eggs do we need?|many|much|some|Los huevos se cuentan: many.
I don't have ___ cash.|any|some|many|En negativas usamos any.
Can I have ___ water, please?|some|many|a|Al pedir algo usamos some.
I ___ hungry.|am|have|do|En inglés "tengo hambre" es "estoy hambriento".
I'd like ___ egg.|an|a|some|An va antes de sonido de vocal.`},
dialogue:{title:'En el restaurante',lines:`A|Good evening. Are you ready to order?|Buenas noches. ¿Listo para ordenar?
B|Yes. I'd like the chicken with rice, please.|Sí. Quisiera el pollo con arroz, por favor.
A|Anything to drink?|¿Algo de tomar?
B|Just some water, thank you.|Solo agua, gracias.
A|Would you like a dessert?|¿Quisiera un postre?
B|No, thanks. How much is the bill?|No, gracias. ¿Cuánto es la cuenta?`,q:`¿Qué pide de comer?|Pollo con arroz|Carne con verduras|Huevos con pan
¿Qué pide de tomar?|Agua|Café|Jugo`},
sound:{title:'Vocal corta y larga',tip:'La i de chicken es corta y relajada, entre "i" y "e". La de cheap es larga y con sonrisa. Cambiarlas cambia la palabra.',pairs:['chip|papa frita','cheap|barato','ship|barco','sheep|oveja']}},

{ title:'Muévete por la ciudad', goal:'Pedir y dar direcciones.',
words:`street|calle|Cross the street.|Cruza la calle.
corner|esquina|It's on the corner.|Está en la esquina.
left|izquierda|Turn left here.|Gira a la izquierda aquí.
right|derecha|It's on the right.|Está a la derecha.
straight|derecho, recto|Go straight ahead.|Sigue derecho.
near|cerca de|Is it near the park?|¿Está cerca del parque?
far|lejos|It's not far.|No está lejos.
next to|al lado de|The bank is next to the hotel.|El banco está al lado del hotel.
between|entre|It's between two shops.|Está entre dos tiendas.
behind|detrás de|The car is behind the house.|El carro está detrás de la casa.
bus stop|parada de bus|Where's the bus stop?|¿Dónde está la parada de bus?
ticket|boleto|One ticket, please.|Un boleto, por favor.
train|tren|The train is late.|El tren está retrasado.
airport|aeropuerto|I need to go to the airport.|Necesito ir al aeropuerto.
map|mapa|Do you have a map?|¿Tienes un mapa?
building|edificio|It's the tall building.|Es el edificio alto.
drive|conducir|I can drive.|Sé conducir.
walk|caminar|You can walk there.|Puedes ir caminando.`,
grammar:{title:'There is, can y los lugares',slides:[
{t:'Hay: there is, there are',p:'"Hay" tiene dos formas: *there is* para una cosa y *there are* para varias. Nunca uses *have* para decir "hay".',x:['There is a bank here.|Hay un banco aquí.','There are two hotels.|Hay dos hoteles.']},
{t:'Can: poder y saber',p:'*Can* sirve para habilidades y permisos. No cambia nunca, no lleva *s*, y el verbo que sigue va sin *to*.',x:['She can drive.|Ella sabe conducir.','Can you help me?|¿Puedes ayudarme?']},
{t:'In, on, at',p:'Piensa de grande a pequeño: *in* para ciudades y espacios, *on* para calles y superficies, *at* para un punto exacto.',x:['in Bogotá, on Main Street|en Bogotá, en la calle principal','at the bus stop|en la parada']}],
ex:`___ a park near here?|Is there|There is|Have|En preguntas se invierte: Is there...?
There ___ three banks.|are|is|have|Son varios: there are.
She can ___ English.|speak|to speak|speaks|Después de can, el verbo va solo.
I live ___ Medellín.|in|on|at|Ciudades llevan in.
I'm ___ the bus stop.|at|in|to|Un punto exacto lleva at.
The bank is ___ the hotel.|next to|next|near of|La expresión completa es next to.`},
dialogue:{title:'Un turista perdido',lines:`A|Excuse me, is there a bank near here?|Disculpa, ¿hay un banco cerca?
B|Yes, there is. Go straight and turn left.|Sí. Sigue derecho y gira a la izquierda.
A|Is it far?|¿Está lejos?
B|No, you can walk. It's next to the hotel.|No, puedes ir caminando. Está al lado del hotel.
A|And where can I take a bus to the airport?|¿Y dónde puedo tomar un bus al aeropuerto?
B|The bus stop is on the corner.|La parada está en la esquina.`,q:`¿Dónde está el banco?|Al lado del hotel|En la esquina|Detrás del parque
¿Dónde pasa el bus al aeropuerto?|En la esquina|En el hotel|En el banco`},
sound:{title:'S con consonante, sin E',tip:'No digas "estrit" ni "estop". Empieza directo con el siseo: sssstreet. Alarga la s antes de seguir.',pairs:['street|calle','stop|parar','straight|derecho','student|estudiante']}},

{ title:'Ahora mismo', goal:'Describir lo que está pasando y el clima.',
words:`weather|clima|How's the weather?|¿Cómo está el clima?
sunny|soleado|It's sunny today.|Hoy está soleado.
rain|lluvia, llover|It's going to rain.|Va a llover.
cold|frío|I'm cold.|Tengo frío.
hot|caliente, caluroso|It's very hot in July.|Hace mucho calor en julio.
wear|llevar puesto|She's wearing a hat.|Ella lleva un sombrero.
shirt|camisa|I like your shirt.|Me gusta tu camisa.
shoes|zapatos|These shoes are new.|Estos zapatos son nuevos.
jacket|chaqueta|Take your jacket.|Lleva tu chaqueta.
talk|hablar|They're talking now.|Están hablando ahora.
listen|escuchar|Listen to me.|Escúchame.
watch|mirar, ver|We're watching a movie.|Estamos viendo una película.
wait|esperar|Wait for me.|Espérame.
look for|buscar|I'm looking for my phone.|Estoy buscando mi teléfono.
call|llamar|Call me later.|Llámame más tarde.
busy|ocupado|Sorry, I'm busy.|Perdón, estoy ocupado.
outside|afuera|The kids are outside.|Los niños están afuera.
phone|teléfono|My phone is on the table.|Mi teléfono está en la mesa.`,
grammar:{title:'Presente continuo',slides:[
{t:'Lo que pasa en este momento',p:'Se forma con *to be* más el verbo terminado en *ing*. Necesitas las dos partes: *I working* está incompleto.',x:["I'm working now.|Estoy trabajando ahora.","It's raining.|Está lloviendo."]},
{t:'Hábito o momento',p:'Compara: *I work* es lo que haces normalmente. *I am working* es ahora. El español a veces mezcla los dos, el inglés no.',x:['I drink coffee every day.|Tomo café todos los días.',"I'm drinking coffee now.|Estoy tomando café ahora."]},
{t:'Verbos que no llevan ing',p:'Los verbos de estado, como *know, want, like, need, understand*, normalmente van en presente simple aunque sea ahora mismo.',x:['I need help.|Necesito ayuda.','I understand now.|Ahora entiendo.']}],
ex:`Look! It ___.|is raining|rains|raining|Pasa ahora: is más ing.
She ___ a red shirt today.|is wearing|wear|wearing|Hoy, ahora: is wearing.
I ___ coffee every morning.|drink|am drinking|drinking|Es un hábito: presente simple.
I ___ your help now.|need|am needing|needing|Need es verbo de estado, sin ing.
What ___ you doing?|are|do|is|You va con are.
They ___ watching TV.|aren't|don't|isn't|Con ing la negación usa to be.`},
dialogue:{title:'Una llamada',lines:`A|Hi! Are you busy? What are you doing?|¡Hola! ¿Estás ocupado? ¿Qué haces?
B|I'm looking for my jacket. It's cold outside.|Busco mi chaqueta. Hace frío afuera.
A|Is it raining there?|¿Está lloviendo allá?
B|Yes, it is. I'm waiting for a taxi.|Sí. Estoy esperando un taxi.
A|Here it's sunny. The kids are playing outside.|Aquí está soleado. Los niños juegan afuera.
B|Lucky you! I'll call you later.|¡Qué suerte! Te llamo más tarde.`,q:`¿Qué está buscando?|Su chaqueta|Su teléfono|Sus zapatos
¿Cómo está el clima de Emma?|Soleado|Lluvioso|Frío`},
sound:{title:'El final -ing',tip:'La ng suena en la parte de atrás de la garganta, como la n de "tango" sin llegar a la g. No digas "workin-gue".',pairs:['working|trabajando','raining|lloviendo','talking|hablando','thing|cosa']}},
];
