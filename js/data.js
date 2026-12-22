const ARMI=[
{l:"Pistola calibro 9",art:"la pistola calibro 9",h:1,c:["Sotto il tappeto c'è un bossolo calibro 9, ancora lucido.","La vetrina della biblioteca è aperta: la pistola non c'è più."]},
{l:"Fucile da caccia",art:"il fucile da caccia",h:3,c:["Nella ferita ci sono pallini da caccia.","Dalla rastrelliera della sala da biliardo manca un fucile."]},
{l:"Veleno per topi",art:"il veleno per topi",h:4,c:["Il bicchiere di Ettore ha un odore amaro di mandorle.","In cantina manca il barattolo del veleno per topi."]},
{l:"Tagliacarte d'argento",art:"il tagliacarte d'argento",h:0,c:["La ferita è stretta e profonda, come di una lama sottile.","Il tagliacarte d'argento è sparito dalla scrivania dello studio."]},
{l:"Cordone della tenda",art:"il cordone della tenda",h:2,c:["Sul collo di Ettore corre un segno sottile, come di una corda.","Alla tenda della serra manca il cordone di seta."]},
{l:"Candeliere di bronzo",art:"il candeliere di bronzo",h:5,c:["Ettore è stato colpito alla nuca con un oggetto pesante.","Dal tavolino della terrazza è sparito il candeliere di bronzo."]},
{l:"Coltello da macellaio",art:"il coltello da macellaio",h:6,c:["La ferita è larga e netta, come quella di una lama pesante.","Dal ceppo della cucina manca il coltello più grande."]},
{l:"Rasoio da barbiere",art:"il rasoio da barbiere",h:7,c:["Sul collo di Ettore c'è un taglio sottile e preciso.","Dal lavabo della camera da letto è sparito il rasoio di Ettore."]}];
const LU=[
{l:"Studio",in:"nello studio",da:"dallo studio",della:"dello studio",d:"una macchia d'inchiostro fresco sul polsino",c:["Sul tappeto dello studio c'è una macchia ancora umida.","Nello studio la lampada da tavolo è rovesciata."]},
{l:"Biblioteca",in:"in biblioteca",da:"dalla biblioteca",della:"della biblioteca",d:"un velo di polvere grigia sulla spalla",c:["In biblioteca un volume è caduto a terra, con una pagina macchiata.","La scala scorrevole della biblioteca è stata spostata da poco."]},
{l:"Serra",in:"nella serra",da:"dalla serra",della:"della serra",d:"un po' di terra scura sotto le unghie",c:["Sulle scarpe di Ettore c'è terriccio della serra.","Nella serra un vaso di orchidee giace in frantumi."]},
{l:"Sala da biliardo",in:"nella sala da biliardo",da:"dalla sala da biliardo",della:"della sala da biliardo",d:"una striscia di gesso blu sulla manica",c:["Sulla giacca di Ettore c'è gesso blu da biliardo.","Sotto il tavolo da biliardo c'è una stecca spezzata."]},
{l:"Cantina",in:"in cantina",da:"dalla cantina",della:"della cantina",d:"una ragnatela impigliata nel bavero",c:["Sui pantaloni di Ettore ci sono ragnatele e polvere di cantina.","In cantina c'è una bottiglia rotta, e il vino non si è ancora asciugato."]},
{l:"Terrazza",in:"sulla terrazza",da:"dalla terrazza",della:"della terrazza",d:"le spalle della giacca bagnate di pioggia",c:["Le scarpe di Ettore sono fradice di pioggia.","La portafinestra della terrazza era aperta e sbatteva nel vento."]},
{l:"Cucina",in:"in cucina",da:"dalla cucina",della:"della cucina",d:"una macchia di farina sulla manica",c:["Sul pavimento della cucina ci sono gocce scure, pulite in fretta.","In cucina una pentola è caduta a terra, e nessuno l'ha raccolta."]},
{l:"Camera da letto",in:"nella camera da letto di Ettore",da:"dalla camera da letto di Ettore",della:"della camera da letto di Ettore",d:"un filo di lana rossa sul risvolto della giacca",c:["Sulla giacca di Ettore c'è un filo di lana rossa, come quello della sua coperta.","Nella camera da letto di Ettore il letto è in disordine, ma nessuno ci ha dormito."]}];
const MO=[
{l:"Eredità",per:"l'eredità",c:["Nello studio c'è la bozza di un nuovo testamento, non ancora firmata.","Ettore aveva convocato il notaio per lunedì: voleva cambiare il testamento."],s:["{X} ascolta con troppa attenzione quando Ettore, tra un brindisi e l'altro, accenna al «nuovo testamento che firmerò lunedì».","Quando la conversazione cade sull'eredità, {X} cambia argomento un po' troppo in fretta."]},
{l:"Debiti",per:"debiti",c:["In un cassetto ci sono cambiali scadute, firmate da uno degli ospiti.","Ettore aveva minacciato di far causa a un debitore entro la settimana."],s:["«C'è chi a questo tavolo mangia con i miei soldi», dice Ettore a voce alta. {X} tiene gli occhi bassi sul piatto.","Al brindisi Ettore guarda {X}: «Ai debiti, che prima o poi si pagano». Nessuno ride."]},
{l:"Gelosia",per:"gelosia",c:["Nel camino c'è una lettera d'amore bruciata a metà.","Ettore aveva scoperto una relazione che qualcuno voleva tenere nascosta."],s:["Tra la minestra e l'arrosto Ettore si china verso {X} e sussurra qualcosa. Si sente soltanto: «…non è roba tua».","{X} osserva Ettore riempire il bicchiere della vicina di posto, e il suo sguardo si indurisce."]},
{l:"Vendetta",per:"vendetta",c:["Nello studio c'è un vecchio ritaglio di giornale su una famiglia rovinata da Ettore.","Ettore aveva ricevuto un biglietto anonimo: «Non ho dimenticato»."],s:["Ettore racconta, divertito, di come anni prima fece chiudere una bottega in paese. {X} smette di mangiare.","Qualcuno ricorda il fallimento di una vecchia ditta di Como. {X} posa il bicchiere con un colpo secco."]},
{l:"Ricatto",per:"un ricatto",c:["Nell'agenda di Ettore c'è scritto: «Ha pagato anche questo mese».","In cassaforte ci sono lettere compromettenti su uno degli ospiti."],s:["Ettore batte un dito sulla tasca della giacca e, guardando {X}, dice: «Qui dentro tengo le cose che contano».","Ettore promette di raccontare, al caffè, «una storiella che farà ridere tutti». {X} impallidisce."]},
{l:"Affari",per:"affari",c:["Nel cestino c'è un contratto strappato per la vendita del setificio.","Ettore aveva rifiutato un'offerta d'affari molto ricca."],s:["Quando Ettore dichiara «il setificio non lo vendo, a nessuno», {X} posa la forchetta e lascia la tavola per qualche minuto.","{X} prova a parlare di affari; Ettore {lo} zittisce con un gesto della mano."]}];
const MANO={sinistra:["Sulla maniglia della porta c'è l'impronta di una mano sinistra: l'assassino è mancino.","Il cassetto è stato forzato con la mano sinistra: l'assassino è mancino."],destra:["Sulla maniglia della porta c'è l'impronta di una mano destra: l'assassino è destrimano.","Il cassetto è stato forzato con la mano destra: l'assassino è destrimano."]};
const FUMO={sigaro:["Nel posacenere c'è un mozzicone di sigaro ancora tiepido.","Sulla giacca di Ettore c'è cenere di sigaro."],sigarette:["Nel posacenere c'è una sigaretta spenta a metà.","Accanto al corpo ci sono cenere di sigaretta e un fiammifero."],no:["Sulla scena non c'è odore di tabacco: chi ha ucciso non fuma.","I posaceneri della stanza sono puliti: l'assassino non fuma."]};
const FUMOL={sigaro:"Fuma il sigaro",sigarette:"Fuma sigarette",no:"Non fuma"};
const AB={
dm:{n:"Doppia mira",d:"Su un enigma rispondono in due: il giocatore di turno e l'armaiolo. Compaiono entrambi gli indizi.",ctx:1},
diag:{n:"Diagnosi",d:"Sceglie un giocatore: l'app mostra a tutti la sua Competenza vera."},
an:{n:"Analisi",d:"Verifica davanti a tutti se un indizio del registro è vero o falso."},
ram:{n:"Rammendo",d:"Un enigma già giocato si rigioca: nuova risposta, nuovo indizio."},
orme:{n:"Orme sbagliate",d:"L'app scagiona davanti a tutti un ospite innocente, scelto a caso."},
foto:{n:"Ricordo fotografico",d:"Sceglie una frase della storia: l'app dice se è un dettaglio vero o un depistaggio."},
cod:{n:"Codicillo",d:"L'app rivela a tutti un movente sbagliato."},
tempo:{n:"Fermare il tempo",d:"Tre minuti in più sull'enigma, e può far rispondere un altro giocatore.",ctx:1},
germ:{n:"Germoglio",d:"Rivela un suggerimento sull'enigma in corso.",ctx:1},
linea:{n:"Linea riservata",d:"Restituisce un gettone Obiezione a chi l'ha già usato."}};
const CH=[
{n:"Mario Bellini",m:"Armaiolo",a:52,ab:"dm",ex:["arma","luogo"],pre:"Con il tuo occhio da armaiolo, dalle tracce sulla scena sei certo di due cose.",mano:"destra",sc:43,fumo:"sigaro",mot:[1,3],r:"Deve a Ettore molto denaro. Anni fa fu lui a fargli chiudere la bottega.",q:"Un'arma racconta sempre chi l'ha usata.",lk:{hair:"short",hc:"#2b2119",hat:"fedora",fh:"mous",acc:"tie",suit:"#2a2620"}},
{n:"Giulio Ferrante",m:"Medico condotto",a:45,ab:"diag",ex:["orario","arma"],pre:"Esaminando il corpo, da medico, sei certo di due cose.",mano:"sinistra",sc:42,fumo:"no",mot:[4,2],r:"Ettore sapeva di un suo errore in corsia. E amavano la stessa donna.",q:"Ho visto morire tanta gente. Mai così.",lk:{hair:"slick",hc:"#3a332b",gl:1,acc:"bow",suit:"#1f1d1a"}},
{n:"Clara Moretti",f:1,m:"Farmacista",a:27,ab:"an",ex:["arma","orario"],pre:"Da farmacista conosci sostanze e tempi d'effetto: sei certa di due cose.",mano:"destra",sc:37,fumo:"sigarette",mot:[0,2],r:"Nipote di Ettore, è nel testamento. Lo zio ostacolava il suo fidanzamento.",q:"Lo zio decideva per tutti. Anche per me.",lk:{hair:"bob",hc:"#3b2a1c",hat:"cloche",acc:"pearls",suit:"#3a2e26"}},
{n:"Rosa Galli",f:1,m:"Sarta",a:38,ab:"ram",ex:["chi","luogo"],pre:"Dai fili e dai tessuti rimasti sulla scena sei certa di due cose.",mano:"sinistra",sc:38,fumo:"sigarette",mot:[3,4],r:"Ettore licenziò suo padre. Lei, cucendo, conosce i segreti di molte famiglie.",q:"Una cucitura storta la vedo a dieci passi.",lk:{hair:"bun",hc:"#4a3524",acc:"scarf",suit:"#33291f"}},
{n:"Aldo Brivio",m:"Calzolaio",a:49,ab:"orme",ex:["chi","orario"],pre:"Dalle impronte e dal fango ancora fresco sei certo di due cose.",mano:"destra",sc:42,fumo:"sigarette",mot:[1,5],r:"Ha con Ettore cambiali scadute. Sperava di fornire le divise al setificio.",q:"Dalle scarpe capisci dove un uomo è stato.",lk:{hair:"short",hc:"#2e241b",hat:"cap",fh:"beard",acc:"open",suit:"#3a3126"}},
{n:"Ernesto Valli",m:"Fotografo",a:34,ab:"foto",ex:["luogo","orario"],pre:"Studiando luci e ombre come in una fotografia, sei certo di due cose.",mano:"sinistra",sc:43,fumo:"sigaro",mot:[4,5],r:"Conserva lastre compromettenti. Curava la pubblicità del setificio.",q:"Le fotografie non mentono. Le persone sì.",lk:{hair:"short",hc:"#1f1913",hat:"beret",fh:"thin",acc:"bow",suit:"#2b2722"}},
{n:"Ugo Lanzi",m:"Notaio",a:61,ab:"cod",ex:["movente","chi"],pre:"Conosci le carte di Ettore meglio di chiunque: sei certo di due cose.",mano:"destra",sc:44,fumo:"no",mot:[0,5],r:"Custodisce il testamento. Era socio occulto di Ettore in un affare.",q:"Ogni firma ha il suo prezzo.",lk:{hair:"bald",hc:"#8a8174",gl:1,fh:"big",acc:"tie",suit:"#1c1b19"}},
{n:"Bruno Ceretti",m:"Orologiaio",a:56,ab:"tempo",ex:["orario","movente"],pre:"Gli orologi della villa e l'agenda di Ettore non hanno segreti per te: sei certo di due cose.",mano:"sinistra",sc:44,fumo:"sigarette",mot:[1,2],r:"Ha debiti di gioco con Ettore. Sua moglie gli era fin troppo vicina.",q:"Il tempo è l'unico testimone che non si compra.",lk:{hair:"short",hc:"#8f877b",loupe:1,fh:"mous",acc:"tie",suit:"#2d2822"}},
{n:"Pietro Fumagalli",m:"Giardiniere",a:31,ab:"germ",ex:["luogo","arma"],pre:"Terra, piante e attrezzi ti raccontano molto: sei certo di due cose.",mano:"destra",sc:44,fumo:"sigaro",mot:[0,3],r:"Si dice sia figlio illegittimo di Ettore. Suo fratello fu rovinato da lui.",q:"Le piante crescono dove le metti. Io no.",lk:{hair:"messy",hc:"#9c7b4c",acc:"scarf",suit:"#3b3428"}},
{n:"Lina Sorrenti",f:1,m:"Centralinista",a:29,ab:"linea",ex:["movente","chi"],pre:"Le telefonate della settimana ti hanno rivelato molto: sei certa di due cose.",mano:"sinistra",sc:37,fumo:"no",mot:[2,0],r:"Segretaria e amante segreta di Ettore, che le aveva promesso un lascito.",q:"Sento tutto. Anche quello che non dovrei.",lk:{hair:"wave",hc:"#1e1712",acc:"headset",suit:"#2e2420"}}];
const PUZ=[
{t:"Il pendolo dell'atrio",lv:"facile",q:"Il pendolo dell'atrio batte le ore come un orologio da dodici: alle nove, per esempio, batte nove colpi. In più batte un colpo solo a ogni mezz'ora. Quanti colpi batte in tutto dalle 21:00 alle 23:00, contando sia i colpi delle 21 sia quelli delle 23?",h:"Scrivi un numero.",hint:"Alle 21 i colpi sono 9, non 21. E non dimenticare le due mezz'ore.",a:["32"]},
{t:"Rossi e bianchi",lv:"facile",q:"In cantina le bottiglie di rosso sono il doppio di quelle di bianco. Se si tolgono 6 bottiglie di rosso, i due vini diventano in numero uguale. Quante bottiglie ci sono in tutto?",h:"Scrivi un numero.",hint:"Chiama b le bottiglie di bianco: quelle di rosso sono 2b.",a:["18"]},
{t:"La famiglia Ardenghi",lv:"facile",q:"Ettore aveva tre figli maschi, e ognuno di loro aveva una sola sorella. Quanti figli aveva Ettore in tutto?",h:"Scrivi un numero.",hint:"La sorella è la stessa per tutti e tre.",a:["4","QUATTRO"]},
{t:"Il telegramma",lv:"facile",q:"Sul tavolo del telegrafo c'è un messaggio: IXRFR. Ogni lettera è stata spostata di tre posti in avanti nell'alfabeto: la A è diventata D, la B è diventata E, e così via. Qual è la parola originale?",h:"Scrivi una parola.",hint:"Torna indietro di tre lettere: la I diventa F.",a:["FUOCO"]},
{t:"I bottoni della sarta",lv:"medio",q:"Ci sono 9 bottoni identici, ma uno è appena più pesante degli altri. Hai una bilancia a due piatti, senza pesi. Qual è il numero minimo di pesate che ti garantisce di trovare il bottone pesante?",h:"Scrivi un numero.",hint:"Dividi i bottoni in tre gruppi da tre.",a:["2","DUE"]},
{t:"Il gatto sul muro",lv:"medio",q:"Il gatto della villa vuole raggiungere la cima del muro del giardino, alto 10 metri. Ogni giorno sale di 3 metri, ma ogni notte scivola giù di 2. In quale giorno arriva in cima?",h:"Scrivi un numero.",hint:"L'ultimo giorno il gatto arriva in cima prima che venga la notte.",a:["8","OTTO","OTTAVO"]},
{t:"I sigari del commendatore",lv:"medio",q:"Con tre mozziconi Ettore arrotola un sigaro nuovo. Se parte da 9 sigari, quanti sigari può fumare in tutto?",h:"Scrivi un numero.",hint:"Anche i sigari arrotolati lasciano mozziconi.",a:["13","TREDICI"]},
{t:"Il taccuino cifrato",lv:"medio",q:"Nel taccuino di Ettore c'è questa sequenza: 1, 11, 21, 1211, 111221. Qual è il numero successivo?",h:"Scrivi un numero.",hint:"Leggi ogni numero ad alta voce, descrivendo quello prima: «un uno», «due uni»…",a:["312211"]},
{t:"La bottiglia e il tappo",lv:"difficile",q:"Una bottiglia con il suo tappo costa 1 lira e 10 centesimi. La bottiglia costa 1 lira più del tappo. Quanto costa il tappo, in centesimi?",h:"Scrivi un numero di centesimi.",hint:"Se il tappo costasse 10 centesimi, la bottiglia ne costerebbe 110, e il totale sarebbe 120.",a:["5","CINQUE"]},
{t:"I candelabri d'argento",lv:"difficile",q:"Cinque cameriere lucidano cinque candelabri in cinque minuti. Quanti minuti impiegano cento cameriere a lucidare cento candelabri?",h:"Scrivi un numero di minuti.",hint:"Ogni cameriera impiega cinque minuti per un candelabro.",a:["5","CINQUE"]},
{t:"La ninfea del lago",lv:"difficile",q:"Una ninfea sul lago raddoppia la sua superficie ogni giorno. In 48 giorni copre tutto lo specchio d'acqua davanti alla villa. In quanti giorni ne copre metà?",h:"Scrivi un numero di giorni.",hint:"Pensa al giorno prima che la ninfea copra tutto.",a:["47","QUARANTASETTE"]},
{t:"Le lancette",lv:"difficile",q:"In un giorno intero, da mezzanotte a mezzanotte, quante volte la lancetta delle ore e quella dei minuti di un orologio si sovrappongono esattamente?",h:"Scrivi un numero.",hint:"Si sovrappongono un po' meno di una volta all'ora: tra le 11 e l'una c'è un solo incontro.",a:["22","VENTIDUE"]}];
const RACC=["Il pendolo dell'atrio batte un colpo solo. Qualcuno, a questo tavolo, sa più di quanto dice.","Teresa porta il caffè. Nessuno lo beve.","Un tuono fa tremare i vetri. La luce vacilla, poi ritorna.","Il telefono squilla una volta, poi tace.","Fuori il lago è nero. Le candele si accorciano.","La porta dello studio è chiusa a chiave. Nessuno ammette di averlo fatto.","Il cane abbaia verso il giardino, poi si calma all'improvviso.","Mancano poche ore all'alba, e la stanchezza rende tutti nervosi.","Lo scalone scricchiola sotto passi che nessuno riconosce.","Le ultime candele tremano. Qualcuno ne accende una nuova.","La pioggia si fa più leggera. Presto arriveranno i carabinieri.","È l'ultima occasione. Poi toccherà all'accusa."];
const SCUSE=["essere salit{o} a prendere uno scialle","essere uscit{o} a fumare sotto il portico","aver cercato un telefono che funzionasse","essersi sentit{o} poco bene","aver aiutato Teresa in cucina","essersi appisolat{o} in una poltrona del corridoio","aver cercato il cane, scappato in giardino","essere andat{o} a chiudere le finestre del piano di sopra","aver tentato di chiamare casa","essere rimast{o} a lungo in bagno"];
const DOPO=["Poco dopo le dieci {X} esce {da}, richiudendo piano la porta.","Teresa, passando in corridoio, vede {X} uscire {da} con aria distratta.","Qualcuno giura di aver visto {X} sulla soglia {della}, verso le dieci.","Verso le dieci {X} attraversa l'atrio di fretta: arriva {da}.","{X} dice di aver cercato un posacenere, ma {lo} hanno vist{o} uscire {da}."];
const BUIE=["Tra le {a} e le {b} {X} sparisce dal salone; dirà di {s}. Al ritorno ha {d}.","Nessuno vede {X} tra le {a} e le {b}. {Lui} sostiene di {s}, ma quando rientra ha {d}.","Dalle {a} alle {b} la poltrona di {X} resta vuota. Più tardi racconterà di {s}; intanto qualcuno nota che ha {d}.","Fra le {a} e le {b} di {X} non c'è traccia. Ricompare con {d}, e spiega di {s}.","Tra le {a} e le {b} {X} si allontana senza dire nulla. Quando torna ha {d}, e giura di {s}."];
const TH4=["arma","orario","luogo","movente"];
const THL={arma:"l'arma",orario:"l'orario",luogo:"il luogo",movente:"il movente",chi:"l'assassino"};
const CATL={arma:"sull'arma",orario:"sull'orario",luogo:"sul luogo",movente:"sul movente",scarpe:"sull'assassino",mano:"sull'assassino",fumo:"sull'assassino"};
const ENIGMA_SEC=300;

const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rnd=n=>Math.floor(Math.random()*n);
const pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const hm=m=>`${Math.floor(m/60)}:${String(m%60).padStart(2,"0")}`;
const SLOT=v=>`${hm(1320+15*v)}–${hm(1335+15*v)}`;
const SA=v=>hm(1320+15*v),SB=v=>hm(1335+15*v);
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const norm=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9]/g,"").replace(/^ORE/,"");

const R6=n=>[...Array(n).keys()];
function portrait(ci){const c=CH[ci],L=c.lk,sk="#c4a27c",sd="#9e7d58",hc=L.hc,su=L.suit,id="p"+ci;
 const hair={
  short:`<path d="M38 64 C36 38 84 38 82 64 C80 52 72 45 60 45 C48 45 40 52 38 64Z" fill="${hc}"/>`,
  slick:`<path d="M38 64 C36 36 84 36 82 62 C78 50 68 44 52 46 C46 48 41 54 38 64Z" fill="${hc}"/><path d="M52 46 C60 44 72 46 80 54" stroke="#00000055" stroke-width="1.2" fill="none"/>`,
  bald:`<path d="M37 70 C36 60 39 56 42 54 L43 70Z M83 70 C84 60 81 56 78 54 L77 70Z" fill="${hc}"/>`,
  bun:`<circle cx="60" cy="38" r="10" fill="${hc}"/><path d="M37 70 C34 40 86 40 83 70 C80 56 72 48 60 48 C48 48 40 56 37 70Z" fill="${hc}"/>`,
  bob:`<path d="M35 86 C30 40 90 40 85 86 C81 82 80 72 80 62 C72 52 48 52 40 62 C40 72 39 82 35 86Z" fill="${hc}"/>`,
  wave:`<path d="M34 98 C26 70 34 40 60 40 C86 40 94 70 86 98 C82 92 84 84 80 76 C82 64 74 52 60 52 C46 52 38 64 40 76 C36 84 38 92 34 98Z" fill="${hc}"/><path d="M42 50 C50 58 54 50 62 48" stroke="#ffffff22" stroke-width="2" fill="none"/>`,
  messy:`<path d="M37 66 C33 40 48 34 60 38 C72 34 88 42 83 66 C80 58 78 54 74 52 L70 56 L64 50 L58 56 L52 50 L46 56 L42 52 C40 56 38 60 37 66Z" fill="${hc}"/>`}[L.hair]||"";
 const hat={
  fedora:`<path d="M42 46 C42 26 78 26 78 46Z" fill="#1d1915"/><rect x="42" y="40" width="36" height="5" fill="#0d0b09"/><ellipse cx="60" cy="47" rx="34" ry="6" fill="#16130f"/>`,
  cap:`<path d="M36 54 C37 34 83 34 84 54 C70 50 50 50 36 54Z" fill="#3b3326"/><path d="M38 54 Q60 47 84 54 Q78 60 60 58 Q44 58 38 54Z" fill="#2b241b"/>`,
  cloche:`<path d="M34 64 C32 32 88 32 86 64 C78 56 42 56 34 64Z" fill="#2a211b"/><path d="M35 58 C46 52 74 52 85 58" stroke="#7a2626" stroke-width="3" fill="none"/>`,
  beret:`<ellipse cx="54" cy="44" rx="28" ry="10" fill="#1a1714" transform="rotate(-8 54 44)"/><rect x="52" y="32" width="3" height="5" fill="#1a1714"/>`}[L.hat]||"";
 const fh={
  mous:`<path d="M50 84 C54 80 58 82 60 83 C62 82 66 80 70 84 C66 86 62 85 60 85 C58 85 54 86 50 84Z" fill="${hc}"/>`,
  thin:`<path d="M52 83 C56 81 64 81 68 83" stroke="${hc}" stroke-width="1.6" fill="none"/>`,
  big:`<path d="M46 86 C52 78 58 81 60 83 C62 81 68 78 74 86 C68 84 64 87 60 86 C56 87 52 84 46 86Z" fill="#cfc6b6"/>`,
  beard:`<path d="M40 76 C42 98 52 104 60 104 C68 104 78 98 80 76 C76 86 70 90 60 90 C50 90 44 86 40 76Z" fill="${hc}"/><path d="M50 84 C54 81 66 81 70 84" stroke="${hc}" stroke-width="2.4" fill="none"/>`}[L.fh]||"";
 const acc={
  tie:`<path d="M57 110 L63 110 L65 132 L60 140 L55 132Z" fill="#5a1f1f"/>`,
  bow:`<path d="M60 112 L49 107 L49 117Z M60 112 L71 107 L71 117Z" fill="#141210"/><circle cx="60" cy="112" r="2" fill="#141210"/>`,
  pearls:[...Array(9)].map((_,i)=>{const t=Math.PI*(0.15+0.7*i/8);return `<circle cx="${(60-18*Math.cos(t)).toFixed(1)}" cy="${(104+10*Math.sin(t)).toFixed(1)}" r="1.9" fill="#efe6d2"/>`}).join(""),
  scarf:`<path d="M44 104 C52 112 68 112 76 104 L78 112 C68 120 52 120 42 112Z" fill="#6b2a24"/><path d="M66 112 L72 134 L64 132Z" fill="#5a221d"/>`,
  open:`<path d="M52 106 L60 120 L68 106" stroke="#d6c7a8" stroke-width="2" fill="none"/>`,
  headset:`<path d="M36 66 C36 32 84 32 84 66" stroke="#141210" stroke-width="3" fill="none"/><rect x="31" y="62" width="9" height="14" rx="3" fill="#141210"/><path d="M36 76 C38 88 46 92 52 90" stroke="#141210" stroke-width="2" fill="none"/><circle cx="53" cy="90" r="2.5" fill="#141210"/>`}[L.acc]||"";
 const gl=L.gl?`<g stroke="#1a1612" stroke-width="1.6" fill="#ffffff10"><circle cx="51" cy="68" r="6"/><circle cx="69" cy="68" r="6"/><path d="M57 68 L63 68 M45 67 L39 65 M75 67 L81 65"/></g>`:"";
 const lp=L.loupe?`<circle cx="69" cy="68" r="7" fill="#ffffff14" stroke="#b9934a" stroke-width="2"/><path d="M76 70 C82 80 80 96 74 104" stroke="#b9934a" stroke-width="1" fill="none"/>`:"";
 const lips=c.f?`<path d="M54 87 C57 85 63 85 66 87 C63 90 57 90 54 87Z" fill="#7a3a34"/>`:`<path d="M54 88 C58 90 62 90 66 88" stroke="#6b4a36" stroke-width="1.6" fill="none"/>`;
 return `<svg viewBox="0 0 120 150" role="img" aria-label="Ritratto di ${esc(c.n)}" style="display:block;width:100%;height:100%">
 <defs><radialGradient id="${id}b" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#5b4a35"/><stop offset="1" stop-color="#1b150e"/></radialGradient>
 <radialGradient id="${id}v" cx=".5" cy=".45" r=".65"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
 <rect width="120" height="150" fill="url(#${id}b)"/>
 ${L.hair==="wave"||L.hair==="bob"?hair:""}
 <path d="M8 150 C12 118 34 106 60 104 C86 106 108 118 112 150Z" fill="${su}"/>
 <path d="M47 106 L60 124 L73 106 C68 104 52 104 47 106Z" fill="#d9c9a8"/>
 <path d="M47 106 L56 128 L44 150 L30 150Z M73 106 L64 128 L76 150 L90 150Z" fill="#00000033"/>
 <rect x="52" y="86" width="16" height="22" rx="4" fill="${sd}"/>
 <ellipse cx="38.5" cy="71" rx="3.5" ry="6" fill="${sd}"/><ellipse cx="81.5" cy="71" rx="3.5" ry="6" fill="${sd}"/>
 <ellipse cx="60" cy="69" rx="22" ry="27" fill="${sk}"/>
 <path d="M60 42 C76 42 82 56 82 70 C82 88 72 96 60 96 C70 90 76 80 76 68 C76 54 70 46 60 42Z" fill="#00000022"/>
 <path d="M46 61 C49 59 53 59 56 61 M64 61 C67 59 71 59 74 61" stroke="#3a2a1c" stroke-width="1.8" fill="none"/>
 <ellipse cx="51" cy="68" rx="2.2" ry="1.6" fill="#1a120b"/><ellipse cx="69" cy="68" rx="2.2" ry="1.6" fill="#1a120b"/>
 <path d="M60 70 C59 75 57 78 58 80 C59 81 61 81 62 80" stroke="#8a6a48" stroke-width="1.3" fill="none"/>
 ${lips}${fh}${L.hair!=="wave"&&L.hair!=="bob"?hair:""}${hat}${gl}${lp}${acc}
 <rect width="120" height="150" fill="url(#${id}v)"/></svg>`}


function weaponIcon(k){return [
 `<path d="M3 9h14l2-2h2v4h-5l-1 2h-3l-1 5H7l1-5H3z"/>`,
 `<path d="M1 11h15l3-2h4v3h-5l-2 2h-5l-1 3H6l1-3H1z"/>`,
 `<path d="M10 2h4v3l3 3v12a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V8l3-3z"/><path d="M9.5 12.5l5 5M14.5 12.5l-5 5" stroke="#0e0d0b" stroke-width="1.6"/>`,
 `<path d="M12 1l2 13-2 9-2-9z"/><rect x="7" y="14" width="10" height="2"/>`,
 `<circle cx="12" cy="12" r="8" fill="none" stroke="#c39a45" stroke-width="2.2"/><circle cx="12" cy="12" r="4" fill="none" stroke="#c39a45" stroke-width="2"/><path d="M19 15l3 6" stroke="#c39a45" stroke-width="2"/>`,
 `<path d="M12 2c1.4 2 2 3.4 1 5h-2c-1-1.6-.4-3 1-5z"/><rect x="10.5" y="7" width="3" height="9"/><rect x="7" y="16" width="10" height="2"/><rect x="9" y="18" width="6" height="3"/>`,
 `<path d="M3 13l13-7 3 2-11 8z"/><rect x="15" y="12" width="7" height="3" rx="1" transform="rotate(-28 18 13)"/>`,
 `<path d="M4 15c4-1 8-4 11-8l2 1c-2 5-7 9-12 9z"/><rect x="14" y="13" width="8" height="3" rx="1.5"/>`][k]}

function mapSVG(no){no=no||6;const off=no<8;
 const W="#cbbd98",room=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
 const lbl=(x,y,t)=>`<text x="${x}" y="${y}" font-family="Limelight,Georgia,serif" font-size="15" fill="#d8b25c">${t}</text>`;
 const door=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#141310"/>`;
 const med=(cx,cy,k)=>`<g><circle cx="${cx}" cy="${cy}" r="15" fill="#0e0d0b" stroke="#c39a45" stroke-width="2"/><g transform="translate(${cx-10.8} ${cy-10.8}) scale(.9)" fill="#c39a45">${weaponIcon(k)}</g>
  <rect x="${cx-38}" y="${cy+18}" width="76" height="16" rx="8" fill="#0e0d0bdd"/><text x="${cx}" y="${cy+30}" text-anchor="middle" font-size="11" fill="#e8dcc0" font-family="Josefin Sans,sans-serif">${["Pistola","Fucile","Veleno","Tagliacarte","Cordone","Candeliere","Coltello","Rasoio"][k]}</text></g>`;
 let books="";for(let x=30;x<190;x+=5)books+=`<rect x="${x}" y="29" width="4" height="8" fill="${["#6b2a24","#3c4a3a","#7a6232","#2f3a4a"][x%4]}"/>`;
 for(let y=40;y<186;y+=5)books+=`<rect x="29" y="${y}" width="8" height="4" fill="${["#6b2a24","#3c4a3a","#7a6232","#2f3a4a"][y%4]}"/>`;
 let steps="";for(let y=226;y<318;y+=8)steps+=`<path d="M164 ${y}h72" stroke="#4a4236" stroke-width="1.5"/>`;
 let chairs="";for(let x=64;x<=208;x+=36)chairs+=`<rect x="${x}" y="447" width="16" height="10" rx="2" fill="#4a2a20"/><rect x="${x}" y="523" width="16" height="10" rx="2" fill="#4a2a20"/>`;
 let balu="";for(let x=26;x<380;x+=8)balu+=`<circle cx="${x}" cy="634" r="2.4" fill="#8a8068"/>`;
 let waves="";for(let y=650;y<690;y+=12)waves+=`<path d="M0 ${y} q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#2c4650" stroke-width="1.2" fill="none"/>`;
 let racks="";for(let x=246;x<368;x+=8)racks+=`<circle cx="${x}" cy="729" r="2.4" fill="#4a1c22"/><circle cx="${x}" cy="789" r="2.4" fill="#4a1c22"/>`;
 let csteps="";for(let y=722;y<800;y+=8)csteps+=`<path d="M30 ${y}h36" stroke="#4a4236" stroke-width="1.5"/>`;
 return `<svg viewBox="0 0 400 960" role="img" aria-label="Pianta della villa vista dall'alto, con le stanze e l'arma che si trova in ognuna" style="width:100%;display:block;border-radius:12px;background:#0c0b09">
 <defs>
 <pattern id="mPl" width="36" height="10" patternUnits="userSpaceOnUse"><rect width="36" height="10" fill="#2a2016"/><path d="M0 10h36M18 0v10" stroke="#1d160f" stroke-width="1"/></pattern>
 <pattern id="mPl2" width="36" height="10" patternUnits="userSpaceOnUse"><rect width="36" height="10" fill="#221a12"/><path d="M0 10h36M8 0v10" stroke="#17110b" stroke-width="1"/></pattern>
 <pattern id="mCh" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#1c1a16"/><rect width="10" height="10" fill="#2b2822"/><rect x="10" y="10" width="10" height="10" fill="#2b2822"/></pattern>
 <pattern id="mTi" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#18211b"/><path d="M0 16h16M16 0v16" stroke="#243128" stroke-width="1"/></pattern>
 <pattern id="mSt" width="28" height="16" patternUnits="userSpaceOnUse"><rect width="28" height="16" fill="#22211d"/><path d="M0 16h28M14 0v8M0 8h28M4 8v8" stroke="#2f2d28" stroke-width="1"/></pattern>
 <pattern id="mSt2" width="28" height="16" patternUnits="userSpaceOnUse"><rect width="28" height="16" fill="#191815"/><path d="M0 16h28M14 0v8M0 8h28M4 8v8" stroke="#24231f" stroke-width="1"/></pattern>
 </defs>
 <rect x="0" y="640" width="400" height="56" fill="#0f1a1d"/>${waves}
 <text x="200" y="676" text-anchor="middle" font-family="Limelight,Georgia,serif" font-size="13" fill="#5f8590">Lago di Como</text>
 ${room(20,20,180,180,"url(#mPl)")}${room(200,20,180,180,"url(#mPl2)")}${room(20,200,110,220,"url(#mTi)")}${room(130,200,140,220,"url(#mCh)")}${room(270,200,110,220,"url(#mPl2)")}${room(20,420,360,140,"url(#mPl)")}${room(20,560,360,80,"url(#mSt)")}
 <!-- biblioteca -->${books}<rect x="28" y="28" width="164" height="10" fill="none" stroke="#3b2a1a"/><path d="M44 60 L60 150 M52 58 L68 148" stroke="#6a5030" stroke-width="2"/>
 <rect x="74" y="108" width="28" height="24" rx="8" fill="#4a1f1f"/><rect x="134" y="108" width="28" height="24" rx="8" fill="#4a1f1f"/><circle cx="118" cy="146" r="10" fill="#3d2a17"/>
 <!-- studio -->${`<ellipse cx="290" cy="106" rx="74" ry="48" fill="#3a1818" opacity=".8"/><rect x="255" y="22" width="60" height="10" fill="#2c2b28"/><rect x="266" y="24" width="38" height="6" fill="#6a2a14"/><rect x="240" y="80" width="100" height="40" rx="3" fill="#3d2a17" stroke="#24170c"/><rect x="250" y="86" width="22" height="14" fill="#d9ccb0" opacity=".8"/><rect x="281" y="126" width="18" height="16" rx="4" fill="#4a1f1f"/><rect x="342" y="30" width="30" height="30" fill="#34332f" stroke="#55534c"/><circle cx="357" cy="45" r="5" fill="none" stroke="#8a8578"/>`}
 <!-- serra -->${[[45,232,14],[102,240,15],[48,282,13],[104,286,12],[45,384,10],[104,384,10]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#29452f"/><circle cx="${x-3}" cy="${y-3}" r="${r*.55}" fill="#3a6142"/>`).join("")}<path d="M75 205 V415" stroke="#2d3a30" stroke-width="10"/>
 <!-- atrio -->${`<rect x="160" y="220" width="80" height="100" fill="#26221d"/>`}${steps}<path d="M160 220v100M240 220v100" stroke="#6a5a3a" stroke-width="3"/><rect x="136" y="206" width="10" height="24" fill="#3d2a17"/><circle cx="141" cy="214" r="3" fill="#c39a45"/>
 <path d="M200 333 l4 9 10 1 -7.5 6.5 2.5 10 -9 -5.5 -9 5.5 2.5 -10 -7.5 -6.5 10 -1z" fill="#9b2626"/><text x="200" y="376" text-anchor="middle" font-size="11" fill="#e0b8a8" font-family="Josefin Sans,sans-serif">corpo, 00:30</text>
 <!-- biliardo -->${`<rect x="295" y="238" width="60" height="110" rx="4" fill="#1e4a36" stroke="#4a3420" stroke-width="7"/>`}${[[297,240],[353,240],[297,293],[353,293],[297,346],[353,346]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="#050505"/>`).join("")}<circle cx="318" cy="270" r="3" fill="#e8e0c8"/><circle cx="332" cy="316" r="3" fill="#9b2626"/><rect x="368" y="226" width="7" height="96" fill="#3d2a17"/>${[232,244,256,268].map(y=>`<path d="M366 ${y}h-14" stroke="#c9b48a" stroke-width="2"/>`).join("")}
 <!-- pranzo -->${`<rect x="56" y="460" width="172" height="60" rx="8" fill="#3d2a17" stroke="#24170c"/>`}${chairs}<rect x="40" y="482" width="10" height="16" rx="2" fill="#4a2a20"/><rect x="234" y="482" width="10" height="16" rx="2" fill="#4a2a20"/><circle cx="110" cy="490" r="5" fill="#c39a45"/><circle cx="175" cy="490" r="5" fill="#c39a45"/>
 <!-- cucina --><rect x="268" y="428" width="104" height="16" fill="#2c2b28"/>${[284,306,328,350].map(x=>`<circle cx="${x}" cy="436" r="5" fill="#111" stroke="#555"/>`).join("")}<rect x="290" y="470" width="60" height="34" fill="#4a3a26"/><rect x="364" y="460" width="10" height="60" fill="#33291c"/>
 <!-- terrazza -->${balu}<circle cx="80" cy="596" r="12" fill="#3a352c"/><circle cx="62" cy="596" r="5" fill="#4a2a20"/><circle cx="98" cy="596" r="5" fill="#4a2a20"/><circle cx="330" cy="596" r="12" fill="#3a352c"/><circle cx="312" cy="596" r="5" fill="#4a2a20"/>
 <!-- cantina -->${room(20,712,360,96,"url(#mSt2)")}${csteps}<circle cx="92" cy="738" r="15" fill="#3a2716" stroke="#24170c" stroke-width="3"/><circle cx="92" cy="782" r="15" fill="#3a2716" stroke="#24170c" stroke-width="3"/><circle cx="130" cy="760" r="15" fill="#3a2716" stroke="#24170c" stroke-width="3"/><rect x="240" y="722" width="132" height="14" fill="#2b1f14"/><rect x="240" y="782" width="132" height="14" fill="#2b1f14"/>${racks}
 <!-- muri -->
 <g fill="none" stroke="${W}" stroke-width="4"><rect x="20" y="20" width="360" height="620"/><path d="M200 20V200M20 200H380M130 200V420M270 200V420M20 420H380M20 560H380M260 420V560"/><rect x="20" y="712" width="360" height="96"/><rect x="20" y="844" width="360" height="96"/></g>
 ${door(150,197,30,6)}${door(220,197,30,6)}${door(127,330,6,30)}${door(267,250,6,30)}${door(150,417,30,6)}${door(120,557,40,6)}${door(257,500,6,30)}
 <path d="M20 200V420" stroke="#8fb0b8" stroke-width="2" stroke-dasharray="6 4"/>
 ${lbl(42,190,"Biblioteca")}${lbl(208,190,"Studio")}${lbl(28,412,"Serra")}${lbl(138,412,"Atrio")}${lbl(278,226,"Biliardo")}${lbl(28,552,"Sala da pranzo")}${lbl(268,462,"Cucina")}${off?`<text x="280" y="535" font-size="11" fill="#8a8170" font-family="Josefin Sans,sans-serif">non in gioco</text>`:""}${lbl(28,578,"Terrazza")}${lbl(246,764,"Cantina")}
 <text x="246" y="777" font-size="11" fill="#a39d8f" font-family="Josefin Sans,sans-serif">piano interrato</text>
 <text x="200" y="215" text-anchor="middle" font-size="11" fill="#cbbd98" font-family="Josefin Sans,sans-serif">Scalone</text>
 <g>${`<rect x="20" y="844" width="360" height="96" fill="url(#mPl2)"/>`}<rect x="40" y="858" width="70" height="56" rx="4" fill="#5a1f22"/><rect x="40" y="858" width="70" height="14" rx="3" fill="#d8ccb0"/><rect x="300" y="852" width="70" height="14" fill="#3d2a17"/><rect x="150" y="900" width="26" height="20" fill="#d8ccb0" opacity=".7"/>${csteps.replace(/M30 (\d+)h36/g,(x,y)=>`M330 ${+y+128}h36`)}</g>
 ${lbl(28,836,"Primo piano")}${lbl(130,870,"Camera da letto")}${off?`<text x="130" y="888" font-size="11" fill="#8a8170" font-family="Josefin Sans,sans-serif">non in gioco</text>`:""}<text x="300" y="934" font-size="11" fill="#a39d8f" font-family="Josefin Sans,sans-serif">scala</text>
 ${off?"":med(318,525,6)+med(250,895,7)}
 ${med(130,66,0)}${med(318,160,3)}${med(75,330,4)}${med(325,374,1)}${med(200,592,5)}${med(192,750,2)}
 </svg>`}


const HERO=`<svg viewBox="0 0 400 230" role="img" aria-label="Villa sul lago di notte con una finestra illuminata" style="width:100%;display:block;margin:18px 0 8px">
 <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070605"/><stop offset="1" stop-color="#2a2418"/></linearGradient></defs>
 <rect width="400" height="230" rx="14" fill="url(#sk)"/><circle cx="318" cy="52" r="22" fill="#e9d9a4"/><circle cx="327" cy="46" r="20" fill="#141210"/>
 <path d="M0 150 L60 118 L120 140 L190 104 L260 136 L330 112 L400 138 V170 H0Z" fill="#1a1712"/>
 <g fill="#040403"><rect x="120" y="98" width="160" height="64"/><rect x="178" y="60" width="44" height="42"/><path d="M172 62 L200 38 L228 62Z"/><path d="M112 100 L200 80 L288 100Z"/>
 <path d="M70 162 C64 130 72 104 78 92 C84 104 92 130 86 162Z"/><path d="M314 162 C308 128 316 100 322 88 C328 100 336 128 330 162Z"/><path d="M96 162 C92 138 98 120 102 112 C106 120 112 138 108 162Z"/></g>
 <g fill="#2a2620"><rect x="134" y="112" width="12" height="18"/><rect x="156" y="112" width="12" height="18"/><rect x="232" y="112" width="12" height="18"/><rect x="254" y="112" width="12" height="18"/><rect x="134" y="138" width="12" height="18"/><rect x="254" y="138" width="12" height="18"/><rect x="194" y="72" width="12" height="16"/></g>
 <rect x="210" y="112" width="12" height="18" fill="#d9ae3f"/><rect x="178" y="134" width="44" height="28" fill="#0a0908"/>
 <rect y="162" width="400" height="68" fill="#0d0c0a"/><g stroke="#d9ae3f" stroke-width="2" opacity=".55"><path d="M212 176 h8 M209 188 h14 M213 200 h6"/></g>
 <g stroke="#e9d9a4" stroke-width="1.5" opacity=".35"><path d="M306 182 h24 M300 196 h36 M312 210 h12"/></g></svg>`;

export {ARMI,LU,MO,MANO,FUMO,FUMOL,AB,CH,PUZ,RACC,SCUSE,DOPO,BUIE,TH4,THL,CATL,ENIGMA_SEC,esc,rnd,pick,shuffle,hm,SLOT,SA,SB,cap,norm,R6,portrait,weaponIcon,mapSVG,HERO};
