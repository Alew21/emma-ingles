import type { RawWeek } from './types';
export const B2: RawWeek[] = [
{ title:'Lo que alguien dijo', goal:'Contar lo que otros dijeron sin citarlos.',
words:`say|decir (algo)|She said it was fine.|Ella dijo que estaba bien.
tell|decirle a alguien|Tell me the truth.|Dime la verdad.
claim|afirmar|He claims he saw it.|Él afirma que lo vio.
mention|mencionar|She mentioned your name.|Ella mencionó tu nombre.
deny|negar|He denied everything.|Él negó todo.
admit|admitir|I admit I was wrong.|Admito que me equivoqué.
warn|advertir|I warned you.|Te lo advertí.
remind|recordarle a alguien|Remind me to call her.|Recuérdame llamarla.
rumor|rumor|It's just a rumor.|Es solo un rumor.
gossip|chisme|I don't like gossip.|No me gusta el chisme.
according to|según|According to Ana, it's closed.|Según Ana, está cerrado.
whether|si (duda)|I don't know whether he's coming.|No sé si viene.
truth|verdad|Nobody knew the truth.|Nadie sabía la verdad.
lie|mentir, mentira|Don't lie to me.|No me mientas.
complain|quejarse|He complains about everything.|Él se queja de todo.
announce|anunciar|They announced the winner.|Anunciaron al ganador.
reply|responder|She hasn't replied yet.|Ella no ha respondido todavía.
misunderstanding|malentendido|It was a misunderstanding.|Fue un malentendido.`,
grammar:{title:'Estilo indirecto',slides:[
{t:'Un paso atrás en el tiempo',p:'Al contar lo que alguien dijo, el verbo retrocede un tiempo: *I am tired* se vuelve *She said she was tired*. *Will* pasa a *would*, *can* a *could*.',x:['He said he was busy.|Dijo que estaba ocupado.',"She said she'd come.|Dijo que vendría."]},
{t:'Say o tell',p:'*Tell* necesita a la persona: *tell me*. *Say* no la necesita. *She said me* es incorrecto.',x:['She told me the truth.|Ella me dijo la verdad.','She said it was late.|Ella dijo que era tarde.']},
{t:'Contar preguntas',p:'Las preguntas contadas pierden su orden: *Where do you live?* se vuelve *He asked where I lived*. Sin *do* y sin inversión. Si es de sí o no, usa *if*.',x:['He asked where I lived.|Preguntó dónde vivía yo.','She asked if I was okay.|Preguntó si yo estaba bien.']}],
ex:`She ___ me she was tired.|told|said|told to|Con la persona directa: told.
He said he ___ call me.|would|will|can|Will retrocede a would.
He asked where I ___.|lived|did live|do live|Sin auxiliar en preguntas contadas.
She asked ___ I was hungry.|if|that|what|Pregunta de sí o no: if.
He ___ that it was late.|said|told|said me|Sin persona: said.
Please ___ me to buy milk.|remind|remember|record|Recordarle a alguien es remind.`},
dialogue:{title:'El malentendido',lines:`A|Laura told me you were leaving the company.|Laura me dijo que dejabas la empresa.
B|What? I said I was leaving early on Friday!|¿Qué? ¡Dije que me iba temprano el viernes!
A|Oh! She also mentioned that you had complained.|¡Oh! También mencionó que te habías quejado.
B|I only asked if we could change the schedule.|Solo pregunté si podíamos cambiar el horario.
A|So it was all a misunderstanding.|Entonces todo fue un malentendido.
B|Yes. Please tell everyone I'm staying.|Sí. Por favor diles a todos que me quedo.`,q:`¿Qué dijo él realmente?|Que salía temprano el viernes|Que renunciaba|Que estaba enfermo
¿Qué había preguntado?|Si podían cambiar el horario|Si podía ganar más|Si Laura mentía`},
sound:{title:'Palabras que se pegan',tip:'Told me suena "toulmi", said it suena "sedit". Los nativos unen el final de una palabra con el inicio de la otra. Practica la frase como una sola palabra larga.',pairs:['told me|me dijo','said it|lo dijo','asked if|preguntó si','a lot of|mucho']}},

{ title:'Phrasal verbs esenciales', goal:'Sonar natural con los verbos que usan los nativos.',
words:`give up|rendirse|Don't give up.|No te rindas.
find out|averiguar|I found out the truth.|Averigüé la verdad.
look after|cuidar|She looks after her grandmother.|Ella cuida a su abuela.
look forward to|esperar con ganas|I look forward to seeing you.|Espero con ganas verte.
put off|aplazar|They put off the meeting.|Aplazaron la reunión.
figure out|descifrar, resolver|I can't figure it out.|No logro descifrarlo.
run out of|quedarse sin|We ran out of milk.|Nos quedamos sin leche.
get over|superar|It took years to get over it.|Tomó años superarlo.
come up with|idear|She came up with a plan.|Ella ideó un plan.
bring up|mencionar, criar|Don't bring up politics.|No menciones la política.
turn down|rechazar, bajar volumen|He turned down the offer.|Él rechazó la oferta.
set up|montar, configurar|I set up the computer.|Configuré el computador.
deal with|lidiar con|I'll deal with it.|Yo me encargo.
carry on|continuar|Carry on, please.|Continúa, por favor.
break down|averiarse|The car broke down.|El carro se averió.
show up|aparecer|He didn't show up.|Él no apareció.
point out|señalar|She pointed out a mistake.|Ella señaló un error.
work out|hacer ejercicio, resolverse|I work out on Mondays.|Hago ejercicio los lunes.`,
grammar:{title:'Cómo funcionan los phrasal verbs',slides:[
{t:'Dos palabras, otro significado',p:'*Give* es dar y *up* es arriba, pero *give up* es rendirse. No traduzcas por partes: apréndelos como una sola palabra.',x:["Don't give up.|No te rindas."]},
{t:'Separables',p:'Muchos se pueden partir: *turn off the TV* o *turn the TV off*. Pero con *it* o *them*, es obligatorio partirlos: *turn it off*, nunca *turn off it*.',x:['Figure it out.|Descífralo.','I turned them down.|Los rechacé.']},
{t:'Inseparables',p:'Otros nunca se separan, sobre todo los de tres palabras: *run out of, look forward to*. Ojo: después de *look forward to* va *ing*.',x:['We ran out of time.|Se nos acabó el tiempo.','I look forward to meeting you.|Espero con ganas conocerte.']}],
ex:`The TV is loud. Turn ___.|it down|down it|it|Con it, el verbo se parte.
I look forward to ___ you.|seeing|see|saw|Después de look forward to va ing.
We ran ___ milk.|out of|off|over|Quedarse sin: run out of.
Don't ___! You're almost there.|give up|give in it|put off|Rendirse: give up.
She ___ a great idea.|came up with|came up|came with up|Idear: come up with.
Who ___ your children?|looks after|looks for|looks up|Cuidar es look after; look for es buscar.`},
dialogue:{title:'El carro no arranca',lines:`A|You're late! We almost gave up on you.|¡Llegas tarde! Casi perdemos la esperanza contigo.
B|Sorry, my car broke down on the highway.|Perdón, mi carro se averió en la autopista.
A|Did you find out what's wrong with it?|¿Averiguaste qué tiene?
B|Yes. I ran out of gas. How embarrassing!|Sí. Me quedé sin gasolina. ¡Qué pena!
A|Well, we put off the meeting until three.|Bueno, aplazamos la reunión hasta las tres.
B|Great. I came up with a new plan while I was waiting.|Genial. Ideé un nuevo plan mientras esperaba.`,q:`¿Por qué se detuvo el carro?|Se quedó sin gasolina|Tuvo un choque|Se dañó una llanta
¿Qué pasó con la reunión?|La aplazaron|La cancelaron|Ya terminó`},
sound:{title:'El golpe va en la partícula',tip:'En give up el acento fuerte cae en UP, no en give. Y se unen: "guivAP". Golpea siempre la segunda palabra.',pairs:['give up|rendirse','find out|averiguar','show up|aparecer','work out|hacer ejercicio']}},

{ title:'Si lo hubiera sabido', goal:'Hablar de arrepentimientos y pasados imaginarios.',
words:`mistake|error|We all make mistakes.|Todos cometemos errores.
blame|culpar|Don't blame me.|No me culpes.
guilty|culpable|I feel guilty.|Me siento culpable.
realize|darse cuenta|I realized it was late.|Me di cuenta de que era tarde.
accident|accidente|There was an accident.|Hubo un accidente.
injured|herido|Nobody was injured.|Nadie resultó herido.
avoid|evitar|You could have avoided it.|Pudiste haberlo evitado.
luckily|por suerte|Luckily, we were safe.|Por suerte, estábamos a salvo.
unfortunately|desafortunadamente|Unfortunately, we lost.|Desafortunadamente, perdimos.
careless|descuidado|It was a careless error.|Fue un error por descuido.
lesson|lección|I learned my lesson.|Aprendí la lección.
forgive|perdonar|Please forgive me.|Por favor perdóname.
consequence|consecuencia|Think about the consequences.|Piensa en las consecuencias.
hindsight|retrospectiva|In hindsight, it was obvious.|En retrospectiva, era obvio.
chance|oportunidad, posibilidad|Give me another chance.|Dame otra oportunidad.
prevent|prevenir, impedir|We can prevent it.|Podemos prevenirlo.
choice|elección|I had no choice.|No tuve opción.
anyway|de todos modos|I went anyway.|Fui de todos modos.`,
grammar:{title:'Tercer condicional',slides:[
{t:'El pasado que no fue',p:'Para imaginar un pasado distinto: *if* más *had* más participio, y *would have* más participio. "Si hubiera sabido, habría ido".',x:['If I had known, I would have come.|Si lo hubiera sabido, habría venido.']},
{t:'Should have: el regaño',p:'*Should have* es "debí haber". *Could have* es "pude haber". Son perfectos para arrepentirse.',x:['I should have studied more.|Debí haber estudiado más.','We could have won.|Pudimos haber ganado.']},
{t:'I wish en pasado',p:'Para lamentar algo que ya pasó, usa *I wish* con *had*.',x:["I wish I hadn't said that.|Ojalá no hubiera dicho eso."]}],
ex:`If I ___ known, I'd have helped.|had|have|would have|Junto a if: had.
You should ___ called me.|have|had|of|Should have más participio. Nunca should of.
If we had left earlier, we ___ the train.|would have caught|would catch|had caught|Consecuencia pasada: would have.
I wish I ___ said that.|hadn't|haven't|didn't|Lamento del pasado: hadn't.
I ___ it was a mistake.|realized|realised of|noticed of|Darse cuenta: realize, sin of.
We ___ mistakes.|make|do|commit us|Los errores se hacen con make.`},
dialogue:{title:'El examen perdido',lines:`A|How did the exam go?|¿Cómo te fue en el examen?
B|Badly. I should have studied more.|Mal. Debí haber estudiado más.
A|What happened?|¿Qué pasó?
B|If I hadn't gone to the party, I would have passed.|Si no hubiera ido a la fiesta, habría aprobado.
A|Don't blame yourself. We all make mistakes.|No te culpes. Todos cometemos errores.
B|I know. Luckily, I have another chance in May.|Lo sé. Por suerte, tengo otra oportunidad en mayo.`,q:`¿Por qué le fue mal?|Fue a una fiesta|Estaba enfermo|Llegó tarde
¿Cuándo tiene otra oportunidad?|En mayo|En marzo|Nunca`},
sound:{title:'Should have suena "shuda"',tip:'Al hablar rápido, have se reduce: should have suena "shudav" o "shuda". Aprende a oírlo aunque tú lo digas completo.',pairs:['should have|debí haber','could have|pude haber','would have|habría','realize|darse cuenta']}},

{ title:'Inglés profesional', goal:'Escribir correos y dirigir reuniones.',
words:`attach|adjuntar|I've attached the report.|He adjuntado el informe.
regarding|con respecto a|I'm writing regarding your order.|Escribo con respecto a su pedido.
request|solicitud, solicitar|We received your request.|Recibimos su solicitud.
provide|proporcionar|Please provide more details.|Por favor proporcione más detalles.
confirm|confirmar|Could you confirm the date?|¿Podría confirmar la fecha?
postpone|posponer|We had to postpone the event.|Tuvimos que posponer el evento.
agenda|orden del día|What's on the agenda?|¿Qué hay en el orden del día?
feedback|comentarios|Your feedback helps us.|Sus comentarios nos ayudan.
available|disponible|Are you available on Monday?|¿Está disponible el lunes?
proposal|propuesta|They accepted the proposal.|Aceptaron la propuesta.
budget|presupuesto|The budget is limited.|El presupuesto es limitado.
invoice|factura|Please send the invoice.|Por favor envíe la factura.
customer|cliente|The customer is waiting.|El cliente está esperando.
issue|asunto, problema|We found an issue.|Encontramos un problema.
ensure|asegurar|Ensure the door is closed.|Asegúrese de que la puerta esté cerrada.
brief|breve|Let's have a brief talk.|Tengamos una charla breve.
sincerely|atentamente|Sincerely, Marta Ruiz|Atentamente, Marta Ruiz
appreciate|agradecer, valorar|I appreciate your time.|Agradezco su tiempo.`,
grammar:{title:'Cortesía y registro',slides:[
{t:'Suavizar',p:'El inglés profesional evita lo directo. En lugar de *I want*, di *I would like*. En lugar de *Can you*, di *Could you*.',x:["I'd like to schedule a call.|Quisiera programar una llamada.",'Could you send it by Friday?|¿Podría enviarlo antes del viernes?']},
{t:'Preguntas indirectas',p:'Lo más cortés es esconder la pregunta: *Could you tell me where the office is?* Fíjate: el verbo vuelve al orden normal, *is* va al final.',x:['Do you know what time it starts?|¿Sabe a qué hora empieza?']},
{t:'By y until',p:'*By Friday* es "a más tardar el viernes". *Until Friday* es "hasta el viernes", una acción que dura. Confundirlos cuesta caro en el trabajo.',x:['Send it by Monday.|Envíalo a más tardar el lunes.',"I'm away until Monday.|Estoy fuera hasta el lunes."]}],
ex:`Could you tell me where ___?|the office is|is the office|does the office is|Pregunta indirecta: orden normal.
I need the report ___ Friday, at the latest.|by|until|since|Plazo máximo: by.
I ___ like to confirm our meeting.|would|do|am|Cortesía: would like.
I'll be on vacation ___ Monday.|until|by|at|Dura hasta el lunes: until.
Please find the invoice ___.|attached|attach|attaching|Fórmula de correo: attached.
I look forward to ___ from you.|hearing|hear|heard|Cierre clásico, con ing.`},
dialogue:{title:'Reprogramar una reunión',lines:`A|Good morning. I'm calling regarding our meeting.|Buenos días. Llamo con respecto a nuestra reunión.
B|Of course. Could you tell me what the issue is?|Claro. ¿Podría decirme cuál es el inconveniente?
A|I'm afraid we have to postpone it. Are you available on Thursday?|Me temo que debemos posponerla. ¿Está disponible el jueves?
B|I am. Could you send me the agenda by Wednesday?|Sí. ¿Podría enviarme el orden del día a más tardar el miércoles?
A|Certainly. I'll attach the budget as well.|Por supuesto. Adjuntaré también el presupuesto.
B|Thank you. I appreciate it.|Gracias. Se lo agradezco.`,q:`¿Para cuándo queda la reunión?|El jueves|El miércoles|El lunes
¿Qué va a adjuntar?|El presupuesto|La factura|Una foto`},
sound:{title:'Cortesía en la melodía',tip:'En Could you la d y la y se funden: "cudyu", casi "cullu". Y la voz baja suave al final. El tono hace la mitad de la cortesía.',pairs:['could you|podría usted','would you|querría usted','available|disponible','schedule|agenda']}},

{ title:'Debatir ideas', goal:'Argumentar, matizar y convencer.',
words:`despite|a pesar de|Despite the rain, we played.|A pesar de la lluvia, jugamos.
whereas|mientras que|I'm tall, whereas he's short.|Yo soy alto, mientras que él es bajo.
therefore|por lo tanto|It's late; therefore, we must go.|Es tarde; por lo tanto, debemos irnos.
moreover|además|It's cheap. Moreover, it's good.|Es barato. Además, es bueno.
evidence|pruebas, evidencia|There's no evidence.|No hay pruebas.
issue|tema, asunto|It's a complex issue.|Es un tema complejo.
society|sociedad|Society is changing.|La sociedad está cambiando.
education|educación|Education changes lives.|La educación cambia vidas.
inequality|desigualdad|Inequality is growing.|La desigualdad está creciendo.
government|gobierno|The government raised taxes.|El gobierno subió los impuestos.
law|ley|It's against the law.|Va contra la ley.
benefit|beneficio|There are many benefits.|Hay muchos beneficios.
drawback|desventaja|The main drawback is the cost.|La principal desventaja es el costo.
approach|enfoque|We need a new approach.|Necesitamos un nuevo enfoque.
widespread|generalizado|It's a widespread problem.|Es un problema generalizado.
tend to|tender a|People tend to forget.|La gente tiende a olvidar.
convince|convencer|You convinced me.|Me convenciste.
likely|probable|It's likely to rain.|Es probable que llueva.`,
grammar:{title:'Conectores de contraste y causa',slides:[
{t:'Although y despite',p:'Los dos expresan contraste, pero *although* lleva una frase con verbo, y *despite* lleva un sustantivo o *ing*. Nunca *despite of*.',x:['Although it was cold, we swam.|Aunque hacía frío, nadamos.','Despite the cold, we swam.|A pesar del frío, nadamos.']},
{t:'Grados de certeza',p:'Un buen debate matiza. *Must be* es casi seguro, *might be* es posible, *can\'t be* es casi imposible.',x:['She must be at work.|Debe de estar en el trabajo.','It might be true.|Puede que sea verdad.']},
{t:'Hablar en general sin the',p:'En español decimos "la educación es importante". En inglés, al generalizar, el artículo desaparece: *Education is important*.',x:['Life is short.|La vida es corta.','People need time.|La gente necesita tiempo.']}],
ex:`___ the rain, we went out.|Despite|Although|Despite of|Con sustantivo: despite, sin of.
___ it was late, she kept working.|Although|Despite|However|Con frase completa: although.
___ is important.|Education|The education|An education the|Al generalizar no lleva the.
He isn't answering. He ___ be asleep.|might|can|must to|Posibilidad: might.
You've just eaten. You ___ be hungry!|can't|mustn't|might|Casi imposible: can't be.
People ___ busy these days.|are|is|be|People es plural: people are.`},
dialogue:{title:'¿Trabajar desde casa?',lines:`A|I think everyone should work from home.|Creo que todos deberían trabajar desde casa.
B|I see your point, but it has some drawbacks.|Entiendo tu punto, pero tiene desventajas.
A|Such as? People tend to be more productive.|¿Como cuáles? La gente tiende a ser más productiva.
B|Some are, whereas others feel isolated.|Algunos sí, mientras que otros se sienten aislados.
A|Despite that, they save hours of traffic.|A pesar de eso, ahorran horas de tráfico.
B|True. A mix of both might be the best approach.|Cierto. Una mezcla de ambos podría ser el mejor enfoque.`,q:`¿Qué desventaja menciona?|El aislamiento|El costo|El ruido
¿Cuál es su conclusión?|Una mezcla de ambos|Solo oficina|Solo casa`},
sound:{title:'El acento cambia la palabra',tip:'Economy se golpea en "co", economic en "no". Al alargar una palabra, el golpe se mueve. Aprende cada palabra con su golpe.',pairs:['education|educación','society|sociedad','evidence|evidencia','approach|enfoque']}},

{ title:'Suena natural', goal:'Entender modismos, humor y habla real.',
words:`piece of cake|pan comido|The exam was a piece of cake.|El examen fue pan comido.
under the weather|indispuesto|I'm feeling under the weather.|Me siento indispuesto.
once in a blue moon|muy rara vez|I eat meat once in a blue moon.|Como carne muy rara vez.
hang out|pasar el rato|Let's hang out on Sunday.|Pasemos el rato el domingo.
gonna|going to (hablado)|I'm gonna call her.|Voy a llamarla.
wanna|want to (hablado)|Do you wanna come?|¿Quieres venir?
kind of|más o menos, algo|It's kind of strange.|Es algo extraño.
awkward|incómodo|It was an awkward silence.|Fue un silencio incómodo.
used to|acostumbrado a|I'm used to the noise.|Estoy acostumbrado al ruido.
figure of speech|forma de hablar|It's just a figure of speech.|Es solo una forma de hablar.
no wonder|con razón|No wonder you're tired!|¡Con razón estás cansado!
fair enough|me parece justo|Fair enough, let's do it.|Me parece justo, hagámoslo.
it's up to you|tú decides|It's up to you.|Tú decides.
make sense|tener sentido|That makes sense.|Eso tiene sentido.
by the way|por cierto|By the way, I love your shoes.|Por cierto, me encantan tus zapatos.
hit the books|ponerse a estudiar|I have to hit the books.|Tengo que ponerme a estudiar.
get the hang of|cogerle el truco|You'll get the hang of it.|Le cogerás el truco.
fluent|que habla con fluidez|She's fluent in English.|Ella habla inglés con fluidez.`,
grammar:{title:'Be used to y habla conectada',slides:[
{t:'Tres frases que se confunden',p:'*I used to run* es "yo solía correr". *I am used to running* es "estoy acostumbrado a correr". *I am getting used to it* es "me estoy acostumbrando".',x:["I'm used to getting up early.|Estoy acostumbrado a madrugar.","I'm getting used to the food.|Me estoy acostumbrando a la comida."]},
{t:'Gonna, wanna, gotta',p:'En la calle, *going to* suena *gonna*, *want to* suena *wanna* y *have got to* suena *gotta*. Úsalos al hablar, nunca en un correo formal.',x:['I gotta go.|Me tengo que ir.',"We're gonna be late.|Vamos a llegar tarde."]},
{t:'Lo que sigue después',p:'Llegaste al final de la ruta, y te felicito. Ahora vive el idioma: series sin subtítulos en español, conversaciones reales y pensar en inglés. *Keep going!*',x:["You've come a long way.|Has recorrido un largo camino."]}],
ex:`I'm used to ___ early.|getting up|get up|got up|Be used to va con ing.
I ___ to live in Cali, years ago.|used|am used|use|Pasado que terminó: used to.
In a formal email, write "I ___ to call you".|am going|gonna|wanna|Gonna y wanna son solo para hablar.
It was easy, a piece of ___.|cake|bread|pie of|El modismo es a piece of cake.
You worked all night? No ___ you're tired!|wonder|surprise of|question|Con razón: no wonder.
You can choose. It's up ___ you.|to|for|at|La expresión es up to you.`},
dialogue:{title:'La última clase',lines:`A|So, this is our last lesson. How do you feel?|Entonces, esta es nuestra última lección. ¿Cómo te sientes?
B|Kind of sad, but proud. I'm used to our chats!|Algo triste, pero orgulloso. ¡Estoy acostumbrado a nuestras charlas!
A|You've come a long way. Was it a piece of cake?|Has recorrido un largo camino. ¿Fue pan comido?
B|Not at all! But I finally got the hang of it.|¡Para nada! Pero al fin le cogí el truco.
A|So, what are you gonna do now?|Entonces, ¿qué vas a hacer ahora?
B|I'm gonna keep practicing. By the way, thank you, Emma.|Voy a seguir practicando. Por cierto, gracias, Emma.`,q:`¿Cómo se siente?|Algo triste, pero orgulloso|Cansado y aburrido|Preocupado
¿Qué va a hacer ahora?|Seguir practicando|Descansar un año|Cambiar de idioma`},
sound:{title:'La T que suena a R',tip:'En inglés americano, la t entre vocales suena como la r suave de "cara": water es "wara", better es "berer". Gotta suena "gara".',pairs:['water|agua','better|mejor','gotta|tener que','a lot of|mucho']}},
];
