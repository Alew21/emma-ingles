import type { RawWeek } from './types';
export const B1: RawWeek[] = [
{ title:'Trabajo y entrevistas', goal:'Hablar de tu experiencia laboral.',
words:`job|empleo|I got a new job.|Conseguí un empleo nuevo.
interview|entrevista|The interview went well.|La entrevista salió bien.
experience|experiencia|I have five years of experience.|Tengo cinco años de experiencia.
skill|habilidad|Listening is a useful skill.|Escuchar es una habilidad útil.
boss|jefe|My boss is very fair.|Mi jefe es muy justo.
coworker|compañero de trabajo|My coworkers are great.|Mis compañeros son geniales.
salary|salario|They discussed the salary.|Hablaron del salario.
hire|contratar|They hired two people.|Contrataron a dos personas.
quit|renunciar|She quit last month.|Ella renunció el mes pasado.
apply for|postularse a|I applied for the position.|Me postulé al puesto.
company|empresa|The company is growing.|La empresa está creciendo.
meeting|reunión|The meeting starts at nine.|La reunión empieza a las nueve.
deadline|fecha límite|The deadline is Friday.|La fecha límite es el viernes.
improve|mejorar|I want to improve my English.|Quiero mejorar mi inglés.
manage|dirigir, lograr|She manages a small team.|Ella dirige un equipo pequeño.
responsible|responsable|I'm responsible for sales.|Soy responsable de ventas.
schedule|horario, agenda|My schedule is flexible.|Mi horario es flexible.
since|desde|I've lived here since 2018.|Vivo aquí desde 2018.`,
grammar:{title:'For, since y el perfecto',slides:[
{t:'Empezó antes y sigue hoy',p:'En español dices "trabajo aquí hace dos años", en presente. En inglés, si empezó antes y continúa, va en presente perfecto: *I have worked here for two years*.',x:["I've worked here for two years.|Trabajo aquí hace dos años."]},
{t:'For o since',p:'*For* mide la duración: *for two years*. *Since* marca el inicio: *since 2020*, *since Monday*.',x:['for three months|durante tres meses','since January|desde enero']},
{t:'Already, yet, just',p:'*Already* es "ya". *Yet* va al final en negativas y preguntas: "todavía" o "ya". *Just* es "acabar de".',x:["I've just finished.|Acabo de terminar.","She hasn't called yet.|Ella no ha llamado todavía."]}],
ex:`I ___ here for five years.|have worked|work|am working|Empezó antes y sigue: presente perfecto.
She has lived in Quito ___ 2020.|since|for|from|2020 es un punto de inicio: since.
We've been friends ___ ten years.|for|since|during|Diez años es duración: for.
Have you finished ___?|yet|already not|since|En preguntas, yet va al final.
I've ___ eaten. I'm full.|already|yet|ever|En afirmativa, ya es already.
He ___ just left.|has|have|is|He lleva has.`},
dialogue:{title:'La entrevista',lines:`A|Thanks for coming. Tell me about your experience.|Gracias por venir. Cuénteme de su experiencia.
B|I've worked in sales for five years.|He trabajado en ventas cinco años.
A|Why do you want to leave your job?|¿Por qué quiere dejar su empleo?
B|I like it, but I'd like to manage a team.|Me gusta, pero me gustaría dirigir un equipo.
A|How long have you studied English?|¿Hace cuánto estudia inglés?
B|Since last year. I practice every day.|Desde el año pasado. Practico todos los días.`,q:`¿En qué área ha trabajado?|Ventas|Salud|Educación
¿Por qué quiere cambiar?|Quiere dirigir un equipo|No le gusta su jefe|Gana poco`},
sound:{title:'J y Y',tip:'Job empieza con un golpe de lengua contra el paladar, como una "ch" con voz. Year es suave, como la i de "hielo". No las mezcles.',pairs:['job|empleo','year|año','jet|avión a reacción','yet|todavía']}},

{ title:'Si pasa esto...', goal:'Hablar de condiciones y consecuencias.',
words:`if|si|If you want, we can go.|Si quieres, podemos ir.
unless|a menos que|I won't go unless you go.|No iré a menos que tú vayas.
otherwise|de lo contrario|Hurry up, otherwise we'll be late.|Apúrate, de lo contrario llegaremos tarde.
result|resultado|The result was good.|El resultado fue bueno.
cause|causa, causar|What caused the problem?|¿Qué causó el problema?
save|ahorrar, guardar|I'm saving money.|Estoy ahorrando dinero.
spend|gastar, pasar tiempo|I spend too much on food.|Gasto demasiado en comida.
borrow|pedir prestado|Can I borrow your pen?|¿Me prestas tu lapicero?
lend|prestar|I can lend you some money.|Puedo prestarte dinero.
afford|poder pagar|I can't afford it.|No puedo pagarlo.
waste|desperdiciar|Don't waste water.|No desperdicies agua.
environment|medio ambiente|We must protect the environment.|Debemos proteger el medio ambiente.
pollution|contaminación|Air pollution is a problem.|La contaminación del aire es un problema.
recycle|reciclar|We recycle glass.|Reciclamos vidrio.
reduce|reducir|We need to reduce costs.|Necesitamos reducir costos.
increase|aumentar|Prices increased again.|Los precios aumentaron otra vez.
goal|meta|My goal is to speak fluently.|Mi meta es hablar con fluidez.
effort|esfuerzo|It takes a lot of effort.|Requiere mucho esfuerzo.`,
grammar:{title:'Condicionales reales',slides:[
{t:'Lo que siempre es verdad',p:'Para verdades generales van dos presentes: *If you heat ice, it melts*. Aquí *if* casi significa "cuando".',x:['If I drink coffee, I sleep badly.|Si tomo café, duermo mal.']},
{t:'Lo que puede pasar',p:'Para un futuro posible: *if* más presente, y *will* en la otra parte. La regla de oro: *will* no va pegado al *if*.',x:["If it rains, we'll stay home.|Si llueve, nos quedaremos en casa."]},
{t:'Unless',p:'*Unless* es "a menos que" y ya trae la negación por dentro. Por eso el verbo que sigue va en positivo.',x:["You'll be late unless you leave now.|Llegarás tarde a menos que salgas ya."]}],
ex:`If it ___, we'll stay home.|rains|will rain|rained|Junto a if va presente.
If you study, you ___ the exam.|will pass|passed|would passed|Consecuencia posible: will.
I won't go ___ you come with me.|unless|if|otherwise|A menos que: unless.
Can I ___ your phone for a minute?|borrow|lend|spend|Pedir prestado es borrow; lend es prestar.
If you ___ ice, it melts.|heat|will heat|heated|Verdad general: dos presentes.
I can't ___ a new car.|afford|spend|pay it|Tener dinero para algo: afford.`},
dialogue:{title:'Ahorrar para un viaje',lines:`A|Are you coming to London with us?|¿Vienes a Londres con nosotros?
B|I can't afford it right now.|No puedo pagarlo en este momento.
A|If you save a little every month, you'll have enough.|Si ahorras un poco cada mes, tendrás suficiente.
B|Maybe. I spend too much on restaurants.|Quizás. Gasto demasiado en restaurantes.
A|If you cook at home, you'll save a lot.|Si cocinas en casa, ahorrarás mucho.
B|You're right. I'll start tomorrow, unless you invite me to dinner!|Tienes razón. ¡Empiezo mañana, a menos que me invites a cenar!`,q:`¿Por qué no puede viajar?|No tiene dinero suficiente|No tiene tiempo|No tiene pasaporte
¿Qué le aconseja Emma?|Cocinar en casa|Buscar otro empleo|Pedir prestado`},
sound:{title:'If contra leave',tip:'If tiene la i corta, relajada. Leave tiene la i larga, tensa y estirada. Practica el contraste con live, vivir.',pairs:['live|vivir','leave|irse','fill|llenar','feel|sentir']}},

{ title:'Opiniones', goal:'Dar tu opinión y no estar de acuerdo con respeto.',
words:`agree|estar de acuerdo|I agree with you.|Estoy de acuerdo contigo.
disagree|no estar de acuerdo|I disagree with that idea.|No estoy de acuerdo con esa idea.
opinion|opinión|In my opinion, it's too long.|En mi opinión, es demasiado largo.
believe|creer|I don't believe it.|No lo creo.
point|punto, argumento|That's a good point.|Ese es un buen punto.
true|verdadero|Is it true?|¿Es verdad?
wrong|equivocado|I was wrong.|Yo estaba equivocado.
fair|justo|That's not fair.|Eso no es justo.
however|sin embargo|It's small. However, it's comfortable.|Es pequeño. Sin embargo, es cómodo.
instead|en lugar de eso|Let's walk instead.|Mejor caminemos.
prefer|preferir|I prefer tea.|Prefiero el té.
mean|significar, querer decir|What do you mean?|¿Qué quieres decir?
reason|razón|There's a good reason.|Hay una buena razón.
news|noticias|The news is good.|Las noticias son buenas.
depend on|depender de|It depends on the price.|Depende del precio.
argue|discutir|They argue all the time.|Discuten todo el tiempo.
suggest|sugerir|I suggest going early.|Sugiero ir temprano.
mind|importar, mente|Do you mind waiting?|¿Te importa esperar?`,
grammar:{title:'¿To o ing después del verbo?',slides:[
{t:'Verbos con to',p:'Algunos verbos piden *to*: *want, need, decide, hope, plan*. Piensa en ellos como verbos que miran al futuro.',x:['I decided to stay.|Decidí quedarme.','I hope to see you.|Espero verte.']},
{t:'Verbos con ing',p:'Otros piden *ing*: *enjoy, avoid, finish, suggest, mind*. Y después de una preposición, como *of* o *about*, siempre va *ing*.',x:['I enjoy reading.|Disfruto leer.',"I'm thinking about moving.|Estoy pensando en mudarme."]},
{t:'I agree, no I am agree',p:'*Agree* ya es verbo, así que no lleva *am*. *I am agree* es un error muy de hispanohablantes. Sácalo de tu vida hoy.',x:['I agree.|Estoy de acuerdo.',"I don't agree.|No estoy de acuerdo."]}],
ex:`I ___ with you.|agree|am agree|agreed to|Agree es verbo, no lleva am.
She enjoys ___.|dancing|to dance|dance|Enjoy va con ing.
We decided ___ early.|to leave|leaving|leave|Decide va con to.
Thanks for ___ me.|helping|help|to help|Después de preposición, ing.
The news ___ good today.|is|are|were|News es singular en inglés.
Do you mind ___ the door?|closing|to close|close|Mind va con ing.`},
dialogue:{title:'¿Ciudad o campo?',lines:`A|I think living in the city is better. Do you agree?|Creo que vivir en la ciudad es mejor. ¿Estás de acuerdo?
B|Not really. I prefer living in a quiet place.|No mucho. Prefiero vivir en un lugar tranquilo.
A|That's a good point, but there are more jobs in the city.|Buen punto, pero hay más empleos en la ciudad.
B|True. However, many people work from home now.|Cierto. Sin embargo, mucha gente trabaja desde casa ahora.
A|It depends on your job, I guess.|Depende de tu trabajo, supongo.
B|Exactly. I'm thinking about moving next year.|Exacto. Estoy pensando en mudarme el próximo año.`,q:`¿Qué prefiere él?|Un lugar tranquilo|La ciudad|Vivir en la playa
¿Qué está pensando hacer?|Mudarse|Renunciar|Estudiar`},
sound:{title:'Suena musical',tip:'En inglés unas sílabas se golpean y otras se encogen. En opinion el golpe va en "pin". Exagera el golpe y serás más claro que con cualquier vocal perfecta.',pairs:['opinion|opinión','suggest|sugerir','prefer|preferir','reason|razón']}},

{ title:'Personas y relaciones', goal:'Describir personas y conectar ideas.',
words:`kind|amable|She's a very kind person.|Ella es una persona muy amable.
shy|tímido|I was a shy child.|Fui un niño tímido.
honest|honesto|Be honest with me.|Sé honesto conmigo.
selfish|egoísta|Don't be selfish.|No seas egoísta.
reliable|confiable|He's a reliable friend.|Es un amigo confiable.
stubborn|terco|My uncle is stubborn.|Mi tío es terco.
trust|confiar en|I trust you.|Confío en ti.
get along|llevarse bien|We get along very well.|Nos llevamos muy bien.
grow up|crecer|I grew up in a small town.|Crecí en un pueblo pequeño.
look like|parecerse a|You look like your dad.|Te pareces a tu papá.
support|apoyar|My family supports me.|Mi familia me apoya.
actually|en realidad|Actually, I'm a nurse.|En realidad, soy enfermera.
relative|pariente|My relatives live in Cali.|Mis parientes viven en Cali.
childhood|infancia|I had a happy childhood.|Tuve una infancia feliz.
used to|solía|I used to play here.|Yo solía jugar aquí.
miss|extrañar|I miss my family.|Extraño a mi familia.
argument|discusión|They had an argument.|Tuvieron una discusión.
apologize|disculparse|I want to apologize.|Quiero disculparme.`,
grammar:{title:'Who, which, that y used to',slides:[
{t:'Unir dos ideas',p:'*Who* une hablando de personas, *which* de cosas, y *that* sirve para ambas. Así pasas de frases sueltas a frases completas.',x:['The woman who called is my aunt.|La mujer que llamó es mi tía.','The book that I read was great.|El libro que leí fue genial.']},
{t:'A veces sobra',p:'Si después viene otro sujeto, puedes borrar *that*. Los nativos lo hacen todo el tiempo.',x:['The movie I saw was funny.|La película que vi era graciosa.']},
{t:'Used to',p:'Para lo que hacías antes y ya no, usa *used to*. Es "yo solía" o el "jugaba" español. En preguntas y negaciones con *did*, pierde la d.',x:['I used to live in Cali.|Yo vivía en Cali.','Did you use to smoke?|¿Fumabas antes?']}],
ex:`The man ___ lives next door is kind.|who|which|what|Para personas: who.
The phone ___ I bought is slow.|that|who|what|Para cosas: that. What no sirve aquí.
I ___ play soccer, but not now.|used to|use to|was used|Hábito terminado: used to.
Did you ___ live here?|use to|used to|using to|Con did pierde la d.
"Actually" significa ___.|en realidad|actualmente|activamente|Falso amigo: actualmente es currently.
You look ___ your mother.|like|as|to|Parecerse es look like.`},
dialogue:{title:'Viejos amigos',lines:`A|Who's the guy who is talking to Laura?|¿Quién es el chico que habla con Laura?
B|That's Diego, the friend that I told you about.|Es Diego, el amigo del que te hablé.
A|Did you grow up together?|¿Crecieron juntos?
B|Yes. He used to live next to my house.|Sí. Él vivía al lado de mi casa.
A|Do you still get along?|¿Todavía se llevan bien?
B|Very well. He's stubborn, but he's the most reliable person I know.|Muy bien. Es terco, pero es la persona más confiable que conozco.`,q:`¿Cómo se conocieron?|Eran vecinos|En el trabajo|En la universidad
¿Cómo es Diego?|Terco pero confiable|Tímido y egoísta|Amable pero mentiroso`},
sound:{title:'Used to suena "yusta"',tip:'Used to se pega: la d desaparece y queda algo como "yustu". No separes las palabras.',pairs:['used to|solía','trust|confiar','stubborn|terco','support|apoyar']}},

{ title:'Tecnología y procesos', goal:'Explicar cómo se hacen las cosas.',
words:`screen|pantalla|The screen is broken.|La pantalla está rota.
charge|cargar, cobrar|I need to charge my phone.|Necesito cargar mi teléfono.
download|descargar|Download the file.|Descarga el archivo.
password|contraseña|I forgot my password.|Olvidé mi contraseña.
device|dispositivo|Turn off your devices.|Apaguen sus dispositivos.
develop|desarrollar|They develop apps.|Ellos desarrollan aplicaciones.
invent|inventar|Who invented the telephone?|¿Quién inventó el teléfono?
build|construir|The house was built in 1950.|La casa fue construida en 1950.
fix|arreglar|Can you fix it?|¿Puedes arreglarlo?
turn on|encender|Turn on the light.|Enciende la luz.
turn off|apagar|Turn off the TV.|Apaga la televisión.
work|funcionar|The printer doesn't work.|La impresora no funciona.
tool|herramienta|It's a useful tool.|Es una herramienta útil.
factory|fábrica|The factory closed.|La fábrica cerró.
produce|producir|Colombia produces coffee.|Colombia produce café.
replace|reemplazar|Replace the battery.|Reemplaza la batería.
data|datos|The data is safe.|Los datos están seguros.
safe|seguro|Is this area safe?|¿Esta zona es segura?`,
grammar:{title:'La voz pasiva',slides:[
{t:'Cuando importa la cosa',p:'Si no importa quién lo hizo, usa la pasiva: *to be* más participio. En español solemos decir "se habla", "se hace".',x:['English is spoken here.|Aquí se habla inglés.','Coffee is produced in Colombia.|El café se produce en Colombia.']},
{t:'Cambia el tiempo con to be',p:'El participio no se mueve; quien cambia es *to be*. *Is made, was made, will be made*.',x:['It was built in 1950.|Fue construido en 1950.','It will be repaired.|Será reparado.']},
{t:'By: quién lo hizo',p:'Si quieres mencionar al autor, usa *by*. Solo si aporta algo; si es obvio, se omite.',x:['It was written by my sister.|Fue escrito por mi hermana.']}],
ex:`This car ___ in Japan.|was made|made|was making|Pasiva: was más participio.
English ___ here.|is spoken|speaks|is speaking|Se habla: is spoken.
The book was written ___ a doctor.|by|for|from|El autor va con by.
The problem ___ tomorrow.|will be fixed|will fix|is fix|Futuro pasivo: will be más participio.
Please ___ the light. It's dark.|turn on|turn off|open|Encender es turn on. Open no va con luces.
My phone doesn't ___.|work|function it|works|Funcionar es work; con doesn't, sin s.`},
dialogue:{title:'Soporte técnico',lines:`A|Technical support, how can I help you?|Soporte técnico, ¿cómo puedo ayudarle?
B|My laptop doesn't work. The screen is black.|Mi portátil no funciona. La pantalla está negra.
A|Have you tried turning it off and on again?|¿Ha intentado apagarlo y encenderlo?
B|Yes, twice. It was repaired last month.|Sí, dos veces. Fue reparado el mes pasado.
A|I see. The battery probably needs to be replaced.|Ya veo. Probablemente hay que reemplazar la batería.
B|Will my data be safe?|¿Mis datos estarán seguros?`,q:`¿Cuál es el problema?|La pantalla está negra|Olvidó la contraseña|No hay internet
¿Qué hay que cambiar?|La batería|La pantalla|El teclado`},
sound:{title:'SH y CH',tip:'Screen y share empiezan distinto a charge. La sh es un "shhh" continuo de pedir silencio. La ch es un golpe corto, como en "chao".',pairs:['share|compartir','chair|silla','shoes|zapatos','choose|elegir']}},

{ title:'Imagina', goal:'Hablar de sueños y situaciones hipotéticas.',
words:`wish|desear, ojalá|I wish I had more time.|Ojalá tuviera más tiempo.
dream|sueño|It's my dream job.|Es el trabajo de mis sueños.
would|(condicional) -ría|I would love to go.|Me encantaría ir.
imagine|imaginar|Imagine a world without cars.|Imagina un mundo sin carros.
win|ganar (competencia)|We won the game.|Ganamos el partido.
earn|ganar (dinero)|She earns a good salary.|Ella gana un buen salario.
lottery|lotería|He won the lottery.|Él ganó la lotería.
wealthy|adinerado|They're a wealthy family.|Son una familia adinerada.
island|isla|We visited a small island.|Visitamos una isla pequeña.
abroad|en el extranjero|I'd like to study abroad.|Me gustaría estudiar en el extranjero.
opportunity|oportunidad|It's a great opportunity.|Es una gran oportunidad.
risk|riesgo|Don't take that risk.|No corras ese riesgo.
regret|arrepentirse|I don't regret it.|No me arrepiento.
brave|valiente|You're very brave.|Eres muy valiente.
change|cambiar|I'd change my job.|Cambiaría de trabajo.
own|propio, poseer|I want my own business.|Quiero mi propio negocio.
business|negocio|Business is good.|El negocio va bien.
succeed|tener éxito|You'll succeed.|Tendrás éxito.`,
grammar:{title:'Segundo condicional y wish',slides:[
{t:'Lo imaginario',p:'Para algo irreal hoy: *if* más pasado, y *would* más verbo. El pasado aquí no es tiempo, es distancia de la realidad. "Si tuviera... haría".',x:['If I had money, I would travel.|Si tuviera dinero, viajaría.']},
{t:'If I were you',p:'En lo imaginario se prefiere *were* para todas las personas. *If I were you* es la forma natural de dar consejos.',x:["If I were you, I'd take the job.|Yo que tú, tomaría el trabajo."]},
{t:'Wish: ojalá',p:'*I wish* más pasado expresa un deseo sobre el presente que hoy no es verdad.',x:['I wish I spoke French.|Ojalá hablara francés.',"I wish I didn't have to go.|Ojalá no tuviera que irme."]}],
ex:`If I ___ rich, I'd travel.|were|am|would be|Imaginario: were.
If you had time, what ___ you do?|would|will|did|Consecuencia imaginaria: would.
I wish I ___ more money.|had|have|will have|Wish más pasado.
If I ___ you, I'd apologize.|were|am|was be|Consejo: If I were you.
She ___ a good salary.|earns|wins|gains|El dinero del trabajo se gana con earn.
If he knew, he ___ tell us.|would|will|did|Situación irreal: would.`},
dialogue:{title:'Si ganaras la lotería',lines:`A|What would you do if you won the lottery?|¿Qué harías si ganaras la lotería?
B|I'd buy a house for my parents.|Compraría una casa para mis padres.
A|That's sweet. Would you stop working?|Qué lindo. ¿Dejarías de trabajar?
B|No, I'd start my own business.|No, empezaría mi propio negocio.
A|If I were you, I'd start now, without the lottery.|Yo que tú, empezaría ya, sin la lotería.
B|I wish I were as brave as you!|¡Ojalá fuera tan valiente como tú!`,q:`¿Qué compraría primero?|Una casa para sus padres|Un carro|Una isla
¿Dejaría de trabajar?|No, tendría su negocio|Sí, viajaría|No lo sabe`},
sound:{title:'Would sin la L',tip:'La l de would, could y should es muda. Would suena igual que wood. Redondea bien los labios para la w, como para dar un beso.',pairs:['would|(condicional)','could|podría','should|debería','wish|desear']}},
];
