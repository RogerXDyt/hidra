// ===== HIDRA · cancionero =====
// m = melodía (nota+octava:duración en tiempos, se recuerda la última), ac = acordes por compás, lt = letra
const CANCIONES=[
{id:'hidra',t:'Somos Hidra',a:'HIDRA',e:'electro',bpm:124,vz:'mujer',cab:4,fin:'Am',f:'I A B C A B C C',p:{
 I:{ac:'Am F C G',n:1},
 A:{ac:'Am F C G Am F C G',n:1,v:1,u:'a',m:'r:.5 a4 a a c5:1 b4:.5 a | c5 b4 a:2 r:1 | r:1 a:.5 a c5 c5 r b4 | c5 d5 c5:1 g4 r | r:.5 a a a c5:1 b4:.5 a | c5 b4 e5:2 r:1 | r:1 d5:.5 d c b4:1 c5:.5 | d e d b4:1.5 r:1',
  lt:['No tengo cuerpo, no tengo piel,\nsolo_el aire que pasa por mí.\nNací de_un número_en un papel\ny_hoy me despierto cantando_aquí.','Si cortas una, me salen dos;\ncada cabeza tiene su voz.\nLa grave tiembla, la_aguda_es luz\ny juntas somos una canción.']},
 B:{ac:'F G Am E7',n:2,v:2,m:'c5:.5 c c d:1 c:.5 b4 c5 | d:1 b4:2 r:.5 d5:.5 | e:1 d:.5 c d c b4:1 | c5:.5 b4:2 r:1.5',lt:'Abre la boca, deja pasar\nel viento que nos hace vibrar.'},
 C:{ac:'Am F C G Am F C.G Am',n:3,m:'e5:1 d e a4 | r:.5 c5 d c a4:1.5 r:.5 | e5:1 d e g | r:.5 e d c d:1.5 r:.5 | e:1 d e a4 | r:.5 c5 d c a4:1.5 r:.5 | e5:1 d e d | r:.5 c b4 g a:1.5 r:.5',lt:'¡Somos Hidra! ¡Oh, oh, oh, oh!\nMuchas voces, un corazón.\n¡Somos Hidra! ¡Oh, oh, oh, oh!\nCien gargantas y_una canción.'}}},
{id:'gato',t:'El gato astronauta',a:'HIDRA',e:'pop',bpm:112,vz:'nina',cab:3,f:'I A B M A B B M',p:{
 I:{ac:'C G Am F',me:'A',n:1},
 A:{ac:'C G Am F C G F.G C',n:2,v:1,m:'e4:.5 e g:1 e:.5 g a:1 | g:1.5 d:.5 r:2 | e:.5 e a:1 g:.5 a c5:1 | a4:1.5 g:.5 r:2 | e:.5 e g:1 e:.5 g c5:1 | b4:1.5 g:.5 r:2 | a:.5 a c5:1 b4:.5 a g:1 | e:1.5 c:.5 r:2',
  lt:['Tengo_un gato_en el tejado\nque se cree_un astronauta;\ncada noche mira_al cielo\ny_a la luna le_hace falta.','Se_ha comprado_un casco rojo\ncon una pecera vieja\ny con siete latas grandes\nfabricó su nave_entera.']},
 B:{ac:'F G C Am F G F.G C',n:3,m:'c5:1 a4 c5 a4 | b:.5 b d5:1.5 b4:.5 r:1 | e5:.5 e e:1 d:.5 c b4:1 | a:2 r | c5:.5 c c:1 a4:.5 b c5:1 | d:2 r | e:.5 d c:1 b4:.5 a b:1 | c5:2 r',lt:'¡Vuela, vuela, gato mío,\nque la noche_es para ti!\nSi te cansas de volar,\nyo te_espero siempre_aquí.'},
 M:{ac:'F G C C',n:2,m:'c5:1 a4 c5:2 | b4:1 g b:2 | c5:3 r:1 | r:4',lt:'Miau, miau, miau, miau, miau, miau, ¡miau!'}}},
{id:'wifi',t:'La luna no tiene wifi',a:'HIDRA',e:'lofi',bpm:80,vz:'hombre',cab:3,f:'I A B A B',p:{
 I:{ac:'Fmaj7 Em7 Dm7 Cmaj7',me:'A',n:1},
 A:{ac:'Fmaj7 Em7 Dm7 Cmaj7 Fmaj7 Em7 Dm7 Cmaj7',n:1,v:1,u:1,m:'r:.5 e4 a:1 g:.5 a c5 b4 | a:1 g:2 r:1 | r:.5 d f:1 e:.5 f a g | f e:1.5 c:1 r | r:.5 e g a:1 a:.5 c5 b4 | a g b:2 r:1 | r:.5 a a g f a:1 g:.5 | f e c:2 r:1',
  lt:['La luna no tiene wifi,\npor eso no_ha visto tu foto.\nYo la miro_a ella_y pienso_en ti\ncon el corazón en modo_avión.','La luna no sabe llamar\nni deja_a nadie_en visto nunca.\nYo le mando besos sin datos,\ncontesta con una marea.']},
 B:{ac:'Dm7 G7 Cmaj7 Am7 Dm7 G7 G7 C',n:2,v:3,m:'a4:1 f:.5 a c5:1 a4:.5 c5 | d c b4:1 g r | g e:.5 g b b:1 a:.5 | g a:1.5 e:1 r | f:.5 f a a c5:1 a4:.5 r | b:1 d5 r:2 | e:.5 d c:1 b4:.5 a g:1 | c5:3 r:1',lt:'Luna lunera, sin cobertura,\ndile que la_estoy esperando,\nque mi batería dura\nlo que dure_esta canción.'}}},
{id:'pa',t:'Rumba del pa amb tomàquet',a:'HIDRA',l:'ca',e:'rumba',bpm:106,vz:'hombre',cab:4,fin:'Am',f:'I A B A B B',p:{
 I:{ac:'Am G F E',me:'B',n:1},
 A:{ac:'Am Am G G F F E E',n:2,v:1,m:'a4:.5 a a c5:1 b4:.5 a:1 | e5:2 r | d5:.5 d d d:1 c:.5 b4:1 | g:2 r | a:.5 a c5:1 c:.5 b4 a:1 | c5:1 a4 r:2 | b:.5 b b:1 a:.5 g# f:1 | e:2 r',
  lt:['Talla_una llesca de pa,\nfrega_el tomàquet madur,\nun raig d\'oli que rellisca\ni_un pessic de sal, segur.','L\'àvia_ho fa molt millor\nque qualsevol restaurant,\ni si_hi poses llonganissa\nja no_hi ha ningú plorant.']},
 B:{ac:'C G Am E C G F.E Am',n:3,m:'c5:.5 c e:1.5 c:.5 r:1 | b4:.5 b d5:1.5 b4:.5 r:1 | c5:.5 c c:1 b4:.5 a b:1 | g#:2 r | c5:.5 c e:1.5 c:.5 r:1 | b4:.5 b d5:1.5 b4:.5 r:1 | a:.5 a c5:1 b4:.5 a g#:1 | a:2 r',lt:'Pa_amb tomàquet, pa_amb tomàquet,\nque no falti mai al plat!\nPa_amb tomàquet, pa_amb tomàquet,\ni la rumba_al teu costat!'}}},
{id:'robot',t:'El robot quiere bailar',a:'HIDRA',e:'reggaeton',bpm:94,vz:'robot',cab:3,fin:'Am',f:'I A B A B B',p:{
 I:{ac:'Am F C G',n:1},
 A:{ac:'Am F C G Am F C G',n:1,v:1,m:'r:.5 a4 a a g a c5 b4 | a:1 r:3 | r:.5 c5 c c b4 c5 d:1 | b4 g r:2 | r:.5 a a a g a c5 b4 | a e5:1 r:2.5 | r:.5 c c c b4 c5 d c | b4:1 a r:2',
  lt:['Tengo tornillos en los pies\ny_un motor en la cintura;\nme muevo_al derecho_y al revés\ny se me_afloja la_armadura.','La batería_al cien por cien\ny las luces de colores;\nsi no me_engraso no bailo bien,\nse me calientan los motores.']},
 B:{ac:'Am F C G Am F C.G Am',n:3,m:'e5:.5 e e:1 d:.5 c d:1 | c:1.5 r:.5 a4 r a r | g5 g f e:1 d:.5 e:1 | d:1.5 r:.5 b4 r b r | e5 e d c:1 a4:.5 c5 c | a4:2 r | e5:.5 e g:1 e:.5 d b4:1 | a:2 r',lt:'El robot quiere bailar, ¡clac! ¡clac!\nNadie lo puede_apagar, ¡clac! ¡clac!\nMueve la tuerca, bibidí,\nque_esta noche_es para mí.'}}},
{id:'dragon',t:'Nana para un dragón',a:'HIDRA',e:'nana',bpm:78,vz:'mujer',cab:3,f:'I A B A B',p:{
 I:{ac:'C Am F G',me:'A',n:0},
 A:{ac:'C Am F G C Am F.G C',n:1,v:1,u:1,m:'g4:1 e:.5 e g:1 a | a:.5 c5:1.5 a4:1 r | f:.5 a:1.5 g:.5 f a:1 | g d:2 r:1 | g e:.5 e g:1 a | a:.5 c5:1.5 a4:1 r | f:.5 f a:1 g:.5 g:1 d:.5 | c:3 r:1',
  lt:['Duérmete, dragón pequeño,\nque_el fuego se_apaga ya.\nGuarda las alas de sueño,\nque la luna_arriba_está.','Ya no rujas a las nubes,\nque las vas a despertar,\nni calientes las estrellas,\nque no_es hora de cenar.']},
 B:{ac:'F C G C F C G C',n:2,m:'a4:1 f a f | g:.5 g c5:1.5 g4:1 r:.5 | d5 d d:1 c:.5 b4 d5:1 | c:3 r:1 | a4 f a f | g:.5 g c5:1.5 g4:1 r:.5 | b b d5:1 b4:.5 a b:1 | c5:3 r:1',lt:'E-a, e-a, dragoncito,\nque mañana_hay que volar.\nE-a, e-a, despacito,\nque_el humito huele_a pan.'}}},
{id:'ruge',t:'Ruge',a:'HIDRA',e:'rock',bpm:138,vz:'hombre',cab:3,fin:'Em',f:'I A B A B B',p:{
 I:{ac:'Em Em C D',n:2},
 A:{ac:'Em Em C D Em Em C D',n:1,v:1,m:'e4:.5 e g:1 e:.5 g a:1 | b g:.5 r:2.5 | g:.5 g g:1 e:.5 g g:1 | a f#:.5 r:2.5 | e:.5 e g:1 e:.5 g a:1 | b g:.5 r:2.5 | c5:.5 c b4:1 a:.5 g a:1 | a d:.5 r:2.5',
  lt:['Me dijeron que no grite,\nque la vida va_en silencio,\npero tengo_un terremoto\ndormido dentro del pecho.','Me pusieron cremallera\nen la boca y_en la risa\ny la rompí con los dientes,\nque para_eso_están, amiga.']},
 B:{ac:'G D Em C G D C D',n:3,m:'d5:2 b4:1 r | d5:2 a4:1 r | e5:.5 e e:1 d:.5 b4 d5:1 | e:2 r | d:2 b4:1 r | d5:2 a4:1 r | e5:.5 e e:1 d:.5 c d:1 | d:2 r',lt:'¡Ruge! ¡Ruge!\n¡Que se_entere la ciudad!\n¡Ruge! ¡Ruge!\n¡Que callarse sienta mal!'}}},
{id:'tortilla',t:'Aria de la tortilla',a:'HIDRA',e:'opera',c:3,bpm:152,vz:'soprano',cab:4,f:'I A B A B',p:{
 I:{ac:'F F C C G7 G7 G7 C',me:'B',n:2},
 A:{ac:'C C G7 G7 G7 G7 C C C C F F C G7 G7 C',n:1,v:1,m:'g4:2 e:1 | c5:2 g4:1 | b:2 d5:1 | f:2 d:1 | b4:2 a:1 | b:2 g:1 | g:2 c5:1 | e:2 c:1 | g4:2 e:1 | c5:2 e:1 | c:2 d:1 | f:2 c:1 | e:2 e:1 | f:2 d:1 | c:2 b4:1 | c5:2 c:1',
  lt:['¡Oh, tortilla de patata,\ncon cebolla o sin ella!\nMe derrito por tu centro,\nque_es más grande que_una_estrella.','En la sartén tú reposas,\ncomo_un sol sobre_el aceite;\nyo te canto_y tú te doras,\ny_el tenedor ya nos siente.']},
 B:{ac:'F F C C G7 G7 C C F F C C G7 G7 G7 C',n:3,m:'c5:1 d c | f:2 c:1 | g4 c5 g4 | e5:2 c:1 | d d d | g:2 f:1 | e e e | g:2 e:1 | c d c | f:2 c:1 | g4 c5 g4 | e5:2 c:1 | d d d | g:2 f:1 | d e d | c:2 c:1',lt:'¡Dale la vuelta, que se me quema!\n¡Ponle más huevo, viva la yema!\n¡Dale la vuelta, que se me quema!\n¡Ponle más huevo, viva la yema!'}}},
{id:'tio',t:'Canta, tió!',a:'HIDRA',l:'ca',e:'villancico',bpm:116,vz:'nina',cab:4,f:'I A B A B B',p:{
 I:{ac:'F C G C',me:'B',n:1},
 A:{ac:'C F G C C F G C',n:2,v:1,m:'e4:.5 e e g:1 e:.5 g:1 | a f r:2 | g:.5 g:1 f:.5 d:1 e:.5 f | e:2 r | e:.5 e e g g e g:1 | a c5 r:2 | b4:.5 b:1 a:.5 g f e d | c:2 r',
  lt:['Sota la manta vermella\nhi dorm un tronc molt formal;\nli dono pa i mandarines\ni_em mira_amb cara de Nadal.','Tots els cosins fem rotllana,\nel padrí porta_un bastó,\nla iaia riu com una nena\ni_el gat s\'amaga_al menjador.']},
 B:{ac:'F C G C F C G C',n:3,m:'a4:1 a:.5 c5 a4:1.5 r:.5 | g:1 g:.5 c5 g4:1.5 r:.5 | b b b d5 d b4 d5:1 | c g4 r:2 | a:1 a:.5 c5 a4:1.5 r:.5 | g:1 g:.5 c5 g4:1.5 r:.5 | b b d5:1 b4:.5 a b:1 | c5 c r:2',lt:'Canta, ti-ó! Canta, ti-ó,\nque si no_et farem pessigolles!\nCanta, ti-ó! Canta, ti-ó,\nque volem torrons i neules!'}}},
{id:'paz',t:'Noche de paz',a:'F. X. Gruber (1818)',e:'vals',c:3,bpm:92,vz:'mujer',cab:4,f:'I A A',p:{
 I:{ac:'C C G7 C',n:1},
 A:{ac:'C C C C G7 G7 C C F F C C F F C C G7 G7 C C C G7 C C',n:1,m:'g4:1.5 a:.5 g:1 | e:3 | g:1.5 a:.5 g:1 | e:3 | d5:2 d:1 | b4:2 b:1 | c5:2 c:1 | g4:3 | a:1 a a | c5:1.5 b4:.5 a:1 | g:1.5 a:.5 g:1 | e:3 | a:1 a a | c5:1.5 b4:.5 a:1 | g:1.5 a:.5 g:1 | e:3 | d5:1 d d | f:1.5 d:.5 b4:1 | c5:3 | e:3 | c:1.5 g4:.5 e:1 | g:1.5 f:.5 d:1 | c:3 | r:3',
  lt:['Noche de paz, noche de_amor,\ntodo duerme_en derredor.\nEntre los astros que_esparcen su luz,\nbella_anunciando_al niñito Jesús,\nbrilla la_estrella de paz,~\nbrilla la_estrella de paz.','Noche de paz, noche de_amor,\noye_humilde_el fiel pastor\ncoros celestes que_anuncian salud,\ngracias y glorias en gran plenitud\npor nuestro buen Redentor,~\npor nuestro buen Redentor.']}}},
{id:'jingle',t:'Jingle Bells',a:'J. Pierpont (1857)',l:'en',e:'villancico',bpm:168,vz:'mujer',cab:4,f:'I A B B',p:{
 I:{ac:'C F G C',n:2,me:'B'},
 A:{ac:'C C C F F G G C C C C F F G G C',n:2,v:2,m:'g4:1 e5 d c | g4:3 g:.5 g | g:1 e5 d c | a4:4 | a:1 f5 e d | b4:4 | g5:1 g f d | e:4 | g4:1 e5 d c | g4:4 | g:1 e5 d c | a4:3 a:1 | a f5 e d | g g g g | a g f d | c:2 g:2',
  lt:"Dashing through the snow in a one horse open sleigh,\no'er the fields we go, laughing all the way.\nBells on bobtails ring, making spirits bright, what\nfun it is to ride and sing a sleighing song tonight! Oh!"},
 B:{ac:'C C C C F C D7 G7 C C C C F C G7 C',n:3,m:'e5:1 e e:2 | e:1 e e:2 | e:1 g c:1.5 d:.5 | e:4 | f:1 f f:1.5 f:.5 | f:1 e e e:.5 e | e:1 d d e | d:2 g:2 | e:1 e e:2 | e:1 e e:2 | e:1 g c:1.5 d:.5 | e:4 | f:1 f f:1.5 f:.5 | f:1 e e e:.5 e | g:1 g f d | c:4',lt:'Jingle bells, jingle bells, jingle all the way!\nOh, what fun it is to ride in a one horse open sleigh! Hey!\nJingle bells, jingle bells, jingle all the way!\nOh, what fun it is to ride in a one horse open sleigh!'}}},
{id:'daisy',t:'Daisy Bell',a:'Harry Dacre (1892)',l:'en',e:'vals',c:3,bpm:174.6,tr:-1,vz:'hombre',cab:4,solo:1,fu:1,f:'A',p:{
 A:{ac:'C C C C F F C C G7 G7 C Am D7 D7 G G7 G7 C Am Am C F C C C G C G C G7 C C',n:2,m:"g5:3 e c g4 | a:1 b c5 a4:2 c5:1 g4:6 | d5:3 g e c | a4:1 b c5 d:2 e:1 d:5 e:1 | f e d g:2 e:1 | d c:4 d:1 | e:2 c:1 a4:2 c5:1 | a4 g:4 g:1 | c5:2 e:1 d:2 g4:1 | c5:2 e:1 d e f | g e c d:2 g4:1 | c5:6",lt:"Daisy, Daisy, give me your answer, do!\nI'm half crazy, all for the love of you!\nIt won't be a stylish marriage,\nI can't afford a carriage,\nbut you'll look sweet upon the seat\nof a bicycle built for two!"}}},
{id:'martinillo',t:'Martinillo (canon)',a:'Popular',e:'nana',bpm:112,vz:'nina',cab:4,canon:8,f:'A A',p:{
 A:{ac:'C C C C C C C C',n:2,m:'c4:1 d e c | c d e c | e f g:2 | e:1 f g:2 | g:.5 a g f e:1 c | g:.5 a g f e:1 c | c g3 c4:2 | c:1 g3 c4:2',lt:'Martinillo, Martinillo,\n¿dónde_está? ¿Dónde_está?\nToca la campana, toca la campana,\n¡din, don, dan! ¡Din, don, dan!'}}},
{id:'alegria',t:'Himno a la alegría',a:'Beethoven (1824) · letra de HIDRA',e:'coral',bpm:104,vz:'tenor',cab:4,f:'I A A',p:{
 I:{ac:'C G C G.C',n:1},
 A:{ac:'C G C G C G C G.C G G.C G.E Am.G C G C G.C',n:3,m:'e4:1 e f g | g f e d | c c d e | e:1.5 d:.5 d:2 | e:1 e f g | g f e d | c c d e | d:1.5 c:.5 c:2 | d:1 d e c | d e:.5 f e:1 c | d e:.5 f e:1 d | c d g3:2 | e4:1 e f g | g f e d | c c d e | d:1.5 c:.5 c:2',
  lt:['Canta, canta, compañero, que la noche se_acabó;\nabre todas las ventanas, que_ha venido_a verte_el sol.\nSi te sientes muy pe~ -queño, junta~ tu voz con mi voz,\nque_un millón de voces juntas mueve_el mundo_alrededor.','Somos muchos y distintos, uno_a uno_y todos hoy;\ncada boca_es una puerta por donde sale_el calor.\nSi te sientes muy pe~ -queño, junta~ tu voz con mi voz,\nque_un millón de voces juntas mueve_el mundo_alrededor.']}}},
{id:'cumple',t:'Cumpleaños feliz',a:'Popular',e:'vals',c:3,bpm:122,vz:'mujer',cab:4,f:'I A A',p:{
 I:{ac:'C G7 C C',n:2},
 A:{ac:'C C G7 G7 C C F C.G7 C',n:2,m:'r:2 g4:.5 g | a:1 g c5 | b4:2 g:.5 g | a:1 g d5 | c:2 g4:.5 g | g5:1 e c | b4 a f5:.5 f | e:1 c d | c:3',lt:'Cumpleaños feliz,\ncumpleaños feliz,\nte deseamos todos\ncumpleaños feliz.'}}},
{id:'cucaracha',t:'La cucaracha',a:'Popular · estrofa de HIDRA',e:'rumba',bpm:112,vz:'tenor',cab:3,f:'I B A B B',p:{
 I:{ac:'C C G C',n:1},
 A:{ac:'C C G G G G C C',n:2,v:1,m:'g4:.5 g g:1 e:.5 g a:1 | g e r:2 | f:.5 f f:1 d:.5 f g:1 | d:2 r | f:.5 f f:1 e:.5 f a:1 | g d r:2 | g:.5 g g:1 f:.5 e d:1 | c:2 r',lt:'Se_ha comprado_un patinete\ncon dos ruedas de verdad\ny se va por todo_el barrio\nsaludando_a los demás.'},
 B:{ac:'C C C C.G G G G G.C',n:3,m:'r:2.5 g3:.5 g g | c4:1.5 e:1 g3:.5 g g | c4:1.5 e:1 r:1.5 | c:.75 c:.25 b3:.75 b:.25 a:.75 a:.25 g:1 | r:2.5 g:.5 g g | b:1.5 d4:1 g3:.5 g g | b:1.5 d4:1 r:1.5 | g:.75 a:.25 g:.75 f:.25 e:.75 d:.25 c:1',lt:'La cucaracha, la cucaracha\nya no puede caminar,\nporque no tiene, porque le falta\nlas dos patitas de_atrás.'}}}
];
