import type { RawWeek } from './types';
export const A2: RawWeek[] = [
{ title:'Lo que hiciste ayer', goal:'Contar qué pasó en el pasado.',
words:`yesterday|ayer|I called you yesterday.|Te llamé ayer.
ago|hace (tiempo)|I moved two years ago.|Me mudé hace dos años.
last|pasado, último|Last night I slept well.|Anoche dormí bien.
went|fui, fue (go)|We went to the beach.|Fuimos a la playa.
saw|vi, vio (see)|I saw your brother.|Vi a tu hermano.
bought|compré, compró (buy)|She bought a new car.|Ella compró un carro nuevo.
ate|comí, comió (eat)|We ate too much.|Comimos demasiado.
took|tomé, tomó (take)|He took a taxi.|Él tomó un taxi.
made|hice, hizo (make)|I made dinner.|Hice la cena.
found|encontré (find)|I found my keys.|Encontré mis llaves.
lost|perdí (lose)|I lost my wallet.|Perdí mi billetera.
forgot|olvidé (forget)|I forgot your birthday.|Olvidé tu cumpleaños.
beach|playa|The beach was empty.|La playa estaba vacía.
party|fiesta|The party was fun.|La fiesta estuvo divertida.
trip|viaje|How was your trip?|¿Cómo estuvo tu viaje?
arrive|llegar|We arrived at noon.|Llegamos al mediodía.
enjoy|disfrutar|I enjoyed the concert.|Disfruté el concierto.
weekend|fin de semana|How was your weekend?|¿Cómo estuvo tu fin de semana?`,
grammar:{title:'Pasado simple',slides:[
{t:'Verbos regulares: ed',p:'Para acciones terminadas agrega *ed*: *work, worked*. Y es igual para todas las personas. Aquí no hay s para *he* ni *she*.',x:['I worked yesterday.|Trabajé ayer.','She called me.|Ella me llamó.']},
{t:'Los irregulares',p:'Los verbos más usados tienen forma propia: *go, went*; *see, saw*; *buy, bought*. No siguen una regla, se aprenden con uso. Por eso están en tus palabras de esta semana.',x:['We went to the beach.|Fuimos a la playa.','I bought bread.|Compré pan.']},
{t:'Did hace el trabajo',p:'Para negar y preguntar usamos *did*. Como *did* ya está en pasado, el verbo vuelve a su forma normal: *Did you go?*, nunca *Did you went?*',x:["I didn't see him.|No lo vi.",'Did you eat?|¿Comiste?']}],
ex:`We ___ to the beach last week.|went|go|goed|El pasado de go es went.
Did you ___ your keys?|find|found|finded|Después de did, forma base.
She ___ me yesterday.|called|calls|did called|Call es regular: called.
I ___ breakfast today.|didn't have|didn't had|not had|Didn't más forma base.
I moved here three years ___.|ago|before|last|Ago va después del tiempo.
The party ___ fun.|was|were|did|El pasado de is es was.`},
dialogue:{title:'El fin de semana',lines:`A|How was your weekend?|¿Cómo estuvo tu fin de semana?
B|It was great! We went to the beach.|¡Genial! Fuimos a la playa.
A|Nice! Did you swim?|¡Qué bien! ¿Nadaste?
B|Yes, but I lost my sunglasses in the water.|Sí, pero perdí mis gafas de sol en el agua.
A|Oh no! Did you find them?|¡Oh no! ¿Las encontraste?
B|No, I didn't. I bought new ones yesterday.|No. Compré unas nuevas ayer.`,q:`¿A dónde fue?|A la playa|A una fiesta|Al cine
¿Qué perdió?|Las gafas de sol|Las llaves|La billetera`},
sound:{title:'Las tres voces de -ed',tip:'Worked suena "workt". Called suena "cold", con d. Solo si el verbo termina en t o d se agrega una sílaba: wanted, "wantid". Nunca digas "work-ed".',pairs:['worked|trabajó','called|llamó','wanted|quiso','needed|necesitó']}},

{ title:'Planes y futuro', goal:'Hablar de planes, promesas y decisiones.',
words:`tomorrow|mañana|See you tomorrow.|Nos vemos mañana.
soon|pronto|I'll be there soon.|Llegaré pronto.
plan|plan, planear|Do you have any plans?|¿Tienes planes?
meet|reunirse, conocer|Let's meet at six.|Veámonos a las seis.
invite|invitar|I'll invite Laura.|Invitaré a Laura.
visit|visitar|We're going to visit Peru.|Vamos a visitar Perú.
travel|viajar|I love to travel.|Me encanta viajar.
stay|quedarse|I'll stay at home.|Me quedaré en casa.
leave|irse, dejar|The bus leaves at nine.|El bus sale a las nueve.
bring|traer|Can you bring some ice?|¿Puedes traer hielo?
decide|decidir|I can't decide.|No puedo decidir.
maybe|quizás|Maybe next time.|Quizás la próxima vez.
probably|probablemente|She'll probably come.|Probablemente vendrá.
promise|prometer|I promise I'll help.|Prometo que ayudaré.
appointment|cita (médica, formal)|I have an appointment at ten.|Tengo una cita a las diez.
birthday|cumpleaños|Her birthday is in May.|Su cumpleaños es en mayo.
free|libre, gratis|Are you free on Friday?|¿Estás libre el viernes?
together|juntos|Let's go together.|Vamos juntos.`,
grammar:{title:'Going to y will',slides:[
{t:'Going to: ya lo decidiste',p:'Usa *be going to* para planes que ya tienes en la cabeza, y para cosas que ves venir. Se parece mucho a "voy a".',x:["I'm going to study tonight.|Voy a estudiar esta noche.","Look at the sky. It's going to rain.|Mira el cielo. Va a llover."]},
{t:'Will: lo decides ahora',p:'Usa *will* cuando decides mientras hablas, prometes, ofreces ayuda u opinas sobre el futuro. No cambia con ninguna persona.',x:["I'll help you.|Yo te ayudo.","She'll love it.|Le va a encantar."]},
{t:'Citas con día y hora',p:'Si ya está en la agenda, los nativos usan el presente continuo. Y con *when* o *if*, no uses *will* en esa parte de la frase.',x:["I'm meeting Ana at six.|Me veo con Ana a las seis.","I'll call you when I arrive.|Te llamo cuando llegue."]}],
ex:`The phone is ringing. I ___ it.|will get|am going to get|get|Lo decides en el momento: will.
We ___ to visit Peru in June. The tickets are ready.|are going|will|go|Es un plan ya decidido: going to.
I'll call you when I ___.|arrive|will arrive|arriving|Después de when no va will.
She will ___ you.|help|helps|to help|Will más forma base.
I promise I ___ late.|won't be|don't|am not|Promesa negativa: won't.
Are you ___ on Friday?|free|freedom|freely|Free significa libre, disponible.`},
dialogue:{title:'Un cumpleaños sorpresa',lines:`A|What are you going to do on Friday?|¿Qué vas a hacer el viernes?
B|Nothing special. Why?|Nada especial. ¿Por qué?
A|We're going to have a surprise party for Laura.|Vamos a hacerle una fiesta sorpresa a Laura.
B|Great idea! I'll bring the cake.|¡Gran idea! Yo llevo la torta.
A|Perfect. We're meeting at my house at seven.|Perfecto. Nos vemos en mi casa a las siete.
B|I'll be there. I promise I won't tell her.|Ahí estaré. Prometo que no le diré.`,q:`¿Qué va a llevar?|La torta|Las bebidas|La música
¿Dónde se reúnen?|En casa de Emma|En un restaurante|En casa de Laura`},
sound:{title:"La contracción 'll",tip:"I'll suena como \"ail\", con una l oscura al fondo de la boca. No digas \"I will\" completo en conversación, suena rígido.",pairs:["I'll|yo (futuro)","she'll|ella (futuro)","we'll|nosotros (futuro)",'will|(futuro)']}},

{ title:'Comparar', goal:'Comparar cosas y elegir la mejor.',
words:`better|mejor|This one is better.|Este es mejor.
worse|peor|The traffic is worse today.|El tráfico está peor hoy.
best|el mejor|You're the best.|Eres el mejor.
bigger|más grande|I need a bigger bag.|Necesito un bolso más grande.
younger|menor, más joven|My brother is younger than me.|Mi hermano es menor que yo.
older|mayor|She's older than you.|Ella es mayor que tú.
fast|rápido|This phone is fast.|Este teléfono es rápido.
slow|lento|The internet is slow.|El internet está lento.
heavy|pesado|The box is heavy.|La caja es pesada.
light|ligero|My laptop is very light.|Mi portátil es muy ligero.
easy|fácil|The test was easy.|El examen fue fácil.
difficult|difícil|It's difficult to explain.|Es difícil de explicar.
quiet|silencioso, tranquilo|It's a quiet town.|Es un pueblo tranquilo.
noisy|ruidoso|My street is noisy.|Mi calle es ruidosa.
same|mismo, igual|We have the same phone.|Tenemos el mismo teléfono.
different|diferente|They're very different.|Son muy diferentes.
choose|elegir|You can choose one.|Puedes elegir uno.
price|precio|What's the price?|¿Cuál es el precio?`,
grammar:{title:'Comparativos y superlativos',slides:[
{t:'Palabra corta: er',p:'Con adjetivos cortos agrega *er* y luego *than*, que es "que". *Big, bigger than*. Nunca digas *more big*.',x:["He's taller than me.|Es más alto que yo.",'This is cheaper.|Este es más barato.']},
{t:'Palabra larga: more',p:'Con adjetivos largos usa *more* antes. Los que terminan en y cambian: *easy, easier*. Y hay rebeldes: *good, better*; *bad, worse*.',x:['It is more expensive than that one.|Es más caro que ese.','My day was worse.|Mi día fue peor.']},
{t:'El más de todos',p:'Para el número uno usa *the* más *est*, o *the most*. Y para decir "tan como", usa *as* a los dos lados.',x:['the fastest car|el carro más rápido',"I'm as tall as my dad.|Soy tan alto como mi papá."]}],
ex:`This bag is ___ than that one.|heavier|more heavy|heaviest|Termina en y: heavier.
She's ___ than me.|older|more old|oldest|Adjetivo corto: older.
It's the ___ restaurant in town.|best|better|goodest|Superlativo irregular: best.
English is ___ than I thought.|easier|more easy|easyer|Easy cambia y por ier.
This phone is more expensive ___ mine.|than|that|as|"Que" en comparaciones es than.
He's as tall ___ his dad.|as|than|like|La fórmula es as ... as.`},
dialogue:{title:'Comprar un teléfono',lines:`A|Which phone do you like?|¿Qué teléfono te gusta?
B|The black one is faster, but it's more expensive.|El negro es más rápido, pero es más caro.
A|And the blue one?|¿Y el azul?
B|It's cheaper and lighter. But the camera is worse.|Es más barato y ligero. Pero la cámara es peor.
A|What's the most important thing for you?|¿Qué es lo más importante para ti?
B|The camera. I'll take the black one.|La cámara. Me llevo el negro.`,q:`¿Cuál tiene peor cámara?|El azul|El negro|Los dos iguales
¿Cuál compra?|El negro|El azul|Ninguno`},
sound:{title:'La vocal invisible',tip:'La e de better y la a de than casi desaparecen. Es un sonido corto y flojo, como un "eh" sin ganas. Es el más usado del inglés.',pairs:['better|mejor','bigger|más grande','than|que','older|mayor']}},

{ title:'Salud y consejos', goal:'Explicar un malestar y dar consejos.',
words:`headache|dolor de cabeza|I have a headache.|Tengo dolor de cabeza.
fever|fiebre|He has a fever.|Él tiene fiebre.
cough|tos, toser|That cough sounds bad.|Esa tos suena mal.
hurt|doler, lastimar|My back hurts.|Me duele la espalda.
sick|enfermo|I feel sick.|Me siento enfermo.
medicine|medicina|Take your medicine.|Toma tu medicina.
healthy|saludable|Fruit is healthy.|La fruta es saludable.
rest|descansar|You need to rest.|Necesitas descansar.
stomach|estómago|My stomach hurts.|Me duele el estómago.
throat|garganta|I have a sore throat.|Tengo dolor de garganta.
arm|brazo|She broke her arm.|Ella se rompió el brazo.
leg|pierna|My leg is better.|Mi pierna está mejor.
feel|sentir|How do you feel?|¿Cómo te sientes?
should|debería|You should sleep more.|Deberías dormir más.
exercise|ejercicio|Exercise is important.|El ejercicio es importante.
avoid|evitar|Avoid sugar at night.|Evita el azúcar de noche.
worried|preocupado|I'm worried about him.|Estoy preocupado por él.
advice|consejo, consejos|Thanks for the advice.|Gracias por el consejo.`,
grammar:{title:'Should, must y have to',slides:[
{t:'Should: un consejo',p:'*Should* es "deberías". Va con el verbo sin *to* y es igual para todos. En negativo es *shouldn\'t*.',x:['You should rest.|Deberías descansar.',"You shouldn't smoke.|No deberías fumar."]},
{t:'Have to: una obligación',p:'*Have to* es "tener que". Cambia a *has to* con *he* y *she*. *Must* también obliga, pero suena más fuerte y formal.',x:['I have to work.|Tengo que trabajar.','She has to take medicine.|Ella tiene que tomar medicina.']},
{t:'La trampa',p:"En negativo se separan mucho. *You don't have to* significa que no es necesario. *You mustn't* significa que está prohibido.",x:["You don't have to come.|No tienes que venir.","You mustn't touch it.|No debes tocarlo."]}],
ex:`You ___ see a doctor.|should|should to|shoulds|Should va directo con el verbo.
She ___ work today.|has to|have to|must to|Con she: has to.
Tomorrow is Sunday. You ___ get up early.|don't have to|mustn't|shouldn't to|No es necesario: don't have to.
My head ___.|hurts|hurt|is hurting me it|Con head, tercera persona: hurts.
Can you give me some ___?|advice|advices|advise|Advice no tiene plural.
You ___ drive so fast. It's dangerous.|shouldn't|don't should|not should|La negación de should es shouldn't.`},
dialogue:{title:'En el doctor',lines:`A|Good morning. How do you feel today?|Buenos días. ¿Cómo se siente hoy?
B|Not very well. I have a fever and a sore throat.|No muy bien. Tengo fiebre y dolor de garganta.
A|How long have you felt like this?|¿Hace cuánto se siente así?
B|For three days. Do I have to take medicine?|Tres días. ¿Tengo que tomar medicina?
A|Yes, twice a day. And you should rest.|Sí, dos veces al día. Y debería descansar.
B|Okay. Thank you for the advice, doctor.|Está bien. Gracias por el consejo, doctora.`,q:`¿Qué síntomas tiene?|Fiebre y dolor de garganta|Tos y dolor de cabeza|Dolor de espalda
¿Cuántas veces al día toma la medicina?|Dos|Una|Tres`},
sound:{title:'TH con aire: throat',tip:'Lengua entre los dientes y solo aire, sin voz. Es como la z de España. No la cambies por t ni por s.',pairs:['throat|garganta','think|pensar','three|tres','health|salud']}},

{ title:'De viaje', goal:'Resolver todo en aeropuerto y hotel.',
words:`luggage|equipaje|My luggage is lost.|Mi equipaje está perdido.
flight|vuelo|Our flight is on time.|Nuestro vuelo está a tiempo.
gate|puerta de embarque|Go to gate twelve.|Ve a la puerta doce.
passport|pasaporte|Show your passport, please.|Muestre su pasaporte, por favor.
delay|retraso|There's a two-hour delay.|Hay un retraso de dos horas.
boarding pass|pase de abordar|Here's my boarding pass.|Aquí está mi pase de abordar.
seat|asiento|Is this seat free?|¿Este asiento está libre?
reservation|reserva|I have a reservation.|Tengo una reserva.
room|habitación|The room has a view.|La habitación tiene vista.
towel|toalla|We need clean towels.|Necesitamos toallas limpias.
included|incluido|Is breakfast included?|¿El desayuno está incluido?
abroad|en el extranjero|He works abroad.|Él trabaja en el extranjero.
border|frontera|We crossed the border.|Cruzamos la frontera.
currency|moneda|What currency do they use?|¿Qué moneda usan?
sightseeing|turismo, pasear|We went sightseeing.|Salimos a hacer turismo.
crowded|lleno de gente|The bus was crowded.|El bus estaba lleno.
miss|perder (un vuelo), extrañar|I missed my flight.|Perdí mi vuelo.
pack|empacar|Did you pack your bag?|¿Empacaste tu maleta?`,
grammar:{title:'Presente perfecto: experiencias',slides:[
{t:'Una vida de experiencias',p:'Se forma con *have* o *has* más el participio. Habla de experiencias sin decir cuándo: *I have been to Peru*. No importa la fecha, importa que lo viviste.',x:["I've been to Peru.|He estado en Perú.","She's tried sushi.|Ella ha probado el sushi."]},
{t:'Ever y never',p:'*Ever* es "alguna vez" y se usa al preguntar. *Never* es "nunca" y ya es negativo, así que no agregues *not*.',x:['Have you ever missed a flight?|¿Alguna vez has perdido un vuelo?',"I've never been abroad.|Nunca he estado en el extranjero."]},
{t:'Si dices cuándo, cambia',p:'En cuanto mencionas un momento terminado, vuelve el pasado simple: *I went to Peru in 2020*. Nunca *I have gone in 2020*.',x:['I have seen that movie.|He visto esa película.','I saw it last week.|La vi la semana pasada.']}],
ex:`Have you ever ___ to Mexico?|been|went|go|Con have va el participio: been.
I ___ to Peru in 2019.|went|have been|have gone|Hay fecha: pasado simple.
She ___ never flown before.|has|have|is|She lleva has.
I've ___ lost my passport.|never|not never|ever not|Never ya niega solo.
We've ___ that movie.|seen|saw|see|El participio de see es seen.
I ___ my flight yesterday.|missed|have missed|lost|Yesterday pide pasado; perder un vuelo es miss.`},
dialogue:{title:'En la recepción',lines:`A|Welcome! Do you have a reservation?|¡Bienvenido! ¿Tiene una reserva?
B|Yes, for two nights. Sorry, our flight had a delay.|Sí, por dos noches. Perdón, nuestro vuelo tuvo un retraso.
A|No problem. Have you ever stayed with us?|No hay problema. ¿Se ha hospedado con nosotros?
B|No, I've never been to this city before.|No, nunca había venido a esta ciudad.
A|Then you should visit the old town. It's beautiful.|Entonces debería visitar el centro histórico. Es hermoso.
B|Thank you. Is breakfast included?|Gracias. ¿El desayuno está incluido?`,q:`¿Cuántas noches se queda?|Dos|Una|Tres
¿Ha estado antes en la ciudad?|No, nunca|Sí, una vez|Sí, muchas veces`},
sound:{title:'V no es B',tip:'Para la v, los dientes de arriba tocan el labio de abajo y haces vibrar. Para la b, los dos labios se cierran. En español suenan igual, en inglés no.',pairs:['very|muy','berry|baya','vest|chaleco','best|mejor']}},

{ title:'Historias', goal:'Contar una anécdota con detalles.',
words:`while|mientras|I read while I wait.|Leo mientras espero.
suddenly|de repente|Suddenly, the lights went out.|De repente se fue la luz.
then|luego, entonces|Then we ran.|Luego corrimos.
finally|finalmente|We finally found it.|Finalmente lo encontramos.
because|porque|I left because I was tired.|Me fui porque estaba cansado.
although|aunque|Although it rained, we went out.|Aunque llovió, salimos.
happen|suceder|What happened?|¿Qué pasó?
fall|caer|I didn't fall.|No me caí.
break|romper|Don't break it.|No lo rompas.
catch|atrapar, tomar|I need to catch a bus.|Tengo que tomar un bus.
laugh|reír|We laughed a lot.|Nos reímos mucho.
cry|llorar|The baby is crying.|El bebé está llorando.
scared|asustado|I was scared.|Yo estaba asustado.
surprised|sorprendido|She looked surprised.|Ella parecía sorprendida.
dark|oscuro|It was dark and cold.|Estaba oscuro y hacía frío.
noise|ruido|I heard a noise.|Escuché un ruido.
stranger|desconocido|A stranger helped us.|Un desconocido nos ayudó.
remember|recordar|I don't remember.|No recuerdo.`,
grammar:{title:'Pasado continuo',slides:[
{t:'El escenario',p:'*Was* o *were* más *ing* pinta el fondo de la historia: lo que estaba pasando. Equivale a "estaba caminando".',x:['I was sleeping.|Yo estaba durmiendo.','They were talking.|Ellos estaban hablando.']},
{t:'La acción que interrumpe',p:'Cuando algo corta la escena, ese algo va en pasado simple. *I was sleeping when the phone rang*. Escena larga, golpe corto.',x:['I was cooking when you called.|Estaba cocinando cuando llamaste.']},
{t:'When y while',p:'*While* suele ir con la acción larga, *when* con la corta. Con estas dos palabras ya puedes contar cualquier anécdota.',x:['While I was walking, it started to rain.|Mientras caminaba, empezó a llover.']}],
ex:`I ___ when the phone rang.|was sleeping|slept|am sleeping|La acción larga: was más ing.
They were talking when I ___.|arrived|was arriving|arrive|La acción corta: pasado simple.
What ___ you doing at eight?|were|was|did|You va con were.
___ I was walking, I saw Ana.|While|During|Because of|Con una acción larga: while.
I left ___ I was tired.|because|although|while of|Da la razón: because.
___ it was raining, we went out.|Although|Because|Suddenly|Contraste: although, aunque.`},
dialogue:{title:'El ruido en la noche',lines:`A|You look tired. What happened?|Te ves cansado. ¿Qué pasó?
B|I was sleeping when I heard a noise.|Estaba durmiendo cuando escuché un ruido.
A|Were you scared?|¿Estabas asustado?
B|Yes! While I was walking to the kitchen, something moved.|¡Sí! Mientras caminaba a la cocina, algo se movió.
A|What was it?|¿Qué era?
B|It was my neighbor's cat. It was eating my chicken!|Era el gato de mi vecino. ¡Se comía mi pollo!`,q:`¿Qué hacía cuando escuchó el ruido?|Dormía|Cocinaba|Leía
¿Qué era el ruido?|Un gato|Un ladrón|El vecino`},
sound:{title:'GH: la letra traicionera',tip:'En laugh y cough la gh suena f. En night y although es muda. No hay regla fija, se aprenden de oído.',pairs:['laugh|reír','cough|tos','night|noche','although|aunque']}},
];
