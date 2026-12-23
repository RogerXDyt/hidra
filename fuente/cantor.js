// ===== HIDRA · cantor: de la letra a los sonidos y de los sonidos a los gestos de la boca =====
const VI={a:0,e:1,i:2,o:3,u:4,E:5,O:6,'@':7,A:8,'&':9,I:10,U:11,3:12,y:13,2:14,j:2,w:4,W:12,'%':13};
const esV=c=>!!c&&'aeiouEO@A&IU3y2'.includes(c), esG=c=>c==='j'||c==='w'||c==='W'||c==='%', esN=c=>esV(c)||esG(c);
const LV='aeiouáéíóúàèìòùïüyâêîôû';

function fonES(w){ const o=[],n=w.length,add=(f,i,t)=>{for(const c of f)o.push({f:c,i,t})};
  if(w==='y') return [{f:'i',i:0}];
  for(let i=0;i<n;i++){ const c=w[i],d=w[i+1]||'',e=w[i+2]||'',a=w[i-1]||'',su=d&&'eiéí'.includes(d),k='áéíóú'.indexOf(c);
    if('aeiou'.includes(c)) add(c,i); else if(k>=0) add('aeiou'[k],i,1); else if(c==='ü') add('w',i);
    else if(c==='y'){ if(d&&LV.includes(d)) add('Y',i); else add('i',i); }
    else if(c==='c'){ if(d==='h'){add('C',i);i++} else add(su?'T':'k',i); }
    else if(c==='q'){ add('k',i); if(d==='u') i++; }
    else if(c==='g'){ if(d==='u'&&e&&'eiéí'.includes(e)){add('g',i);i++} else add(su?'x':'g',i); }
    else if(c==='l'&&d==='l'){ add('Y',i);i++; }
    else if(c==='r'){ if(d==='r'){add('R',i);i++} else add(i===0||'nls'.includes(a)?'R':'r',i); }
    else if(c==='x') add(i?'ks':'s',i); else if(c==='w') add('gw',i);
    else { const m={'ñ':'N',j:'x',z:'T',v:'b','ç':'s'}[c]||('ptkbdfslmn'.includes(c)?c:''); if(m) add(m,i); } }
  o.forEach((x,k)=>{ if((x.f==='i'||x.f==='u')&&!x.t){ const p=o[k-1],s=o[k+1]; if(s&&esV(s.f)&&s.i-x.i<=1) x.f=x.f==='i'?'j':'w'; else if(p&&esV(p.f)&&!(p.f===x.f)&&x.i-p.i<=1) x.f=x.f==='i'?'j':'w'; } });
  acento(o,/[aeiouns]$/.test(w)&&!/[aeo][iu]s$/.test(w)?1:0); return o; }
function acento(o,pen){ const v=o.filter(x=>esV(x.f)); if(!v.length||v.some(x=>x.t)) return; v[Math.max(0,v.length-1-pen)].t=1; }

const CAat=new Set("el la els les un a de del dels al als en amb per que i o em et es ens us se me te li lo sa ta ma mon ton son com si na".split(' '));
const CAex={tot:'o',tots:'o',bo:'o',jo:'O',cor:'O',or:'O',nom:'O',home:'O',dona:'O',bona:'O',sona:'O',boca:'o',meu:'e',teu:'e',seu:'e',festa:'e',neu:'E',peu:'E',nen:'e',nena:'e',mes:'e',cançons:'o'};
function fonCA(w){ const o=[],n=w.length,add=(f,i,t)=>{for(const c of f)o.push({f:c,i,t})};
  for(let i=0;i<n;i++){ const c=w[i],d=w[i+1]||'',e=w[i+2]||'',a=w[i-1]||'',su=d&&'eiéèí'.includes(d),k='àéèíòóú'.indexOf(c),va=a&&LV.includes(a),vd=d&&LV.includes(d);
    if('aeiou'.includes(c)){ if(c==='i'&&va&&d==='x') continue; if(c==='i'&&va&&d==='g'&&i+2>=n){ add('C',i); i++; continue; } add(c,i); }
    else if(k>=0) add('aeEiOou'[k],i,1); else if(c==='ï') add('i',i,2); else if(c==='ü') add(va?'u':'w',i);
    else if(c==='c') { if(d==='h'){add('k',i);i++} else add(su?'s':'k',i); } else if(c==='ç') add('s',i);
    else if(c==='q'){ add('k',i); if(d==='u'){ i++; if(e&&'aoàòó'.includes(e)) add('w',i); } }
    else if(c==='g'){ if(d==='u'&&e&&'eiéèí'.includes(e)){add('g',i);i++} else if(d==='u'&&e&&'aoàòó'.includes(e)){add('gw',i);i++} else add(su?'Z':i===n-1?'k':'g',i); }
    else if(c==='j') add('Z',i); else if(c==='t'&&(d==='g'||d==='j')){ add('J',i);i++; } else if(c==='t'&&d==='x'){ add('C',i);i++; }
    else if(c==='n'&&d==='y'){ add('N',i);i++; } else if(c==='l'&&d==='l'){ add('L',i);i++; } else if(c==='l'&&d==='·'){ add('l',i);i+=2; }
    else if(c==='s'){ if(d==='s'){add('s',i);i++} else add(va&&vd?'z':'s',i); } else if(c==='z') add('z',i);
    else if(c==='x') add(va&&w[i-1]!=='i'&&vd&&w[0]==='e'?'gz':'S',i);
    else if(c==='r'){ if(d==='r'){add('R',i);i++} else if(i===n-1&&/[aeio]r$/.test(w)&&n>3&&!/^(amor|tresor|favor|valor|color)$/.test(w)){} else add(i===0||'nls'.includes(a)?'R':'r',i); }
    else if(c==='t'&&i===n-1&&'nl'.includes(a)){} else if('bd'.includes(c)&&i===n-1) add(c==='b'?'p':'t',i);
    else { const m={v:'b','ñ':'N'}[c]||('ptkbdfslmn'.includes(c)?c:''); if(m) add(m,i); } }
  o.forEach((x,k)=>{ if((x.f==='i'||x.f==='u')&&!x.t){ const p=o[k-1]; if(k===0&&o[1]&&esV(o[1].f)&&w.length>2) x.f=x.f==='i'?'j':'w'; else if(p&&esV(p.f)&&x.i-p.i===1) x.f=x.f==='i'?'j':'w'; } });
  if(!CAat.has(w)){ acento(o,/([aeiou]s?|en|in)$/.test(w)&&!esG(o.length?o[o.length-1].f:'')?1:0); }
  o.forEach((x,k)=>{ if(!esV(x.f)) return; if(x.t){ const s=(o[k+1]||{}).f||''; if(CAex[w]&&(x.f==='o'||x.f==='e')) x.f=CAex[w]; else if(x.t===1&&!/[éóèò]/.test(w)){ if(x.f==='o') x.f=/[nmt]/.test(s)||s===''||(s==='r'&&k>=o.length-2)?'o':'O'; else if(x.f==='e') x.f=/[lrRw]/.test(s)?'E':'e'; } }
    else x.f=x.f==='a'||x.f==='e'?'@':x.f==='o'?'u':x.f; }); return o; }

const EN=Object.fromEntries("the:D@ a:@ an:&n and:&nd i:aj you:ju he:hi she:Si it:It we:wi they:Dej me:mi my:maj your:jOW our:awW his:hIz her:h3 is:Iz are:AW am:&m was:w@z be:bi been:bIn to:tu too:tu two:tu do:du of:@v in:In on:An at:&t all:Ol for:fOW from:fW@m with:wIT this:DIs that:D&t what:w@t when:wEn where:wEW there:DEW here:hIW who:hu how:haw now:naw no:now not:nAt so:sow go:gow oh:ow love:l@v heart:hAWt night:najt light:lajt tonight:t@najt right:Wajt fly:flaj sky:skaj high:haj time:tajm mine:majn life:lajf like:lajk eyes:ajz sing:sIG song:sOG singing:sIGIG come:k@m some:s@m one:w@n once:w@ns every:EvWi never:nEv3 ever:Ev3 over:ov3 baby:bejbi day:dej way:wej say:sej stay:stej away:@wej today:t@dej dream:dWim feel:fil see:si free:fWi world:w3ld girl:g3l boy:bOj home:howm know:now old:owld cold:kowld hold:howld star:stAW stars:stAWz moon:mun sun:s@n sleep:slip peace:pis silent:sajl@nt holy:howli calm:kAm bright:bWajt round:Wawnd mother:m@D3 child:tSajld infant:InfInt tender:tEnd3 mild:majld heavenly:hEv@nli jingle:dZIGg@l bells:bElz bell:bEl fun:f@n ride:Wajd horse:hOWs open:owp@n sleigh:slej dashing:d&SIG through:TWu snow:snow fields:fildz laughing:l&fIG spirits:spIWIts ring:WIG making:mejkIG hello:hElow voice:vOjs throat:TWowt code:kowd made:mejd daisy:dejzi give:gIv answer:&ns3 crazy:kWejzi marriage:m&WIdZ stylish:stajlIS sweet:swit upon:@pAn seat:sit bicycle:bajsIk@l built:bIlt have:h&v has:h&z had:h&d will:wIl would:wUd could:kUd can:k&n can't:k&nt don't:downt won't:wownt i'm:ajm you're:jOW it's:Its i'll:ajl let's:lEts let:lEt yes:jEs dance:d&ns music:mjuzIk up:@p down:dawn out:awt good:gUd new:nu year:jIW happy:h&pi birthday:b3Tdej merry:mEWi christmas:kWIsm@s friend:fWEnd friends:fWEndz little:lIt@l wonder:w@nd3 twinkle:twIGk@l diamond:dajm@nd above:@b@v if:If or:OW but:b@t by:baj as:&z us:@s them:DEm then:DEn more:mOW want:wAnt need:nid take:tejk make:mejk look:lUk back:b&k just:dZ@st only:ownli again:@gEn water:wOt3 fire:faj3 people:pip@l say:sej said:sEd face:fejs place:plejs hands:h&ndz hand:h&nd rain:Wejn long:lOG strong:stWOG alone:@lown soul:sowl gone:gOn half:h&f afford:@fOWd carriage:k&WIdZ you'll:jul o'er:Or bobtails:bAbtejlz hey:hej whoa:wow".split(' ').map(x=>x.split(':')));
function fonEN(w){ let p=EN[w]; if(!p&&/s$/.test(w)&&EN[w.slice(0,-1)]) p=EN[w.slice(0,-1)]+'z';
  if(!p){ let x=w.replace(/tion\b/,'S@n').replace(/igh/g,'aj').replace(/ee|ea/g,'i').replace(/oo/g,'u').replace(/ou|ow/g,'aw').replace(/ai|ay/g,'ej').replace(/oa/g,'ow').replace(/sh/g,'S').replace(/ch/g,'tS').replace(/th/g,'T').replace(/ph/g,'f').replace(/ck/g,'k').replace(/ng/g,'G').replace(/qu/g,'kw').replace(/wh/g,'w').replace(/(er|ir|ur)(?![aeiou])/g,'3').replace(/([aiou])([bdfgklmnprstvz])e$/,(m,v,c)=>({a:'ej',i:'aj',o:'ow',u:'u'}[v]+c)).replace(/e$/,'').replace(/y$/,'i').replace(/(.)\1/g,'$1');
    p=x.replace(/c(?=[ei])/g,'s').replace(/c/g,'k').replace(/x/g,'ks').replace(/r/g,'W').replace(/(?<![ejaow])a(?![jw])/g,'&').replace(/e(?!j)/g,'E').replace(/i/g,'I').replace(/(?<!a)o(?!w)/g,'A').replace(/u/g,'@').replace(/y/g,'j').replace(/[^ptkbdgfsSTvzZDhmnNGlLjwWaeiouEO@A&IU3]/g,''); }
  p=p.replace(/tS/g,'C').replace(/dZ/g,'J'); const o=[...p].map((f,k)=>({f,i:Math.min(w.length-1,Math.floor(k*w.length/p.length))})); const v=o.find(x=>esV(x.f)&&x.f!=='@')||o.find(x=>esV(x.f)); if(v&&!/^(the|a|an|and|of|to|in|on|at|for|with|it|is|my|your|be)$/.test(w)) v.t=1; return o; }
const FON={es:fonES,ca:fonCA,en:fonEN};

// una palabra -> sílabas [{txt,f,ton}]
function silabas(pal,id){
  const lim=pal.replace(/^[^\p{L}\d']+|[^\p{L}\d'·]+$/gu,''), par=lim.split('-'), w=par.join('').toLowerCase().replace(/’/g,"'"), wt=par.join('');
  if(!w) return []; let o; const ap=w.indexOf("'");
  if(id!=='en'&&ap>0){ const A=FON[id](w.slice(0,ap)).map(x=>({...x,t:0})), B=FON[id](w.slice(ap+1)).map(x=>({...x,i:x.i+ap+1})); if(id==='ca') A.forEach(x=>{if(esV(x.f))x.f='@'}); o=A.concat(B); } else o=FON[id](w);
  if(!o.some(x=>esV(x.f))) o.push({f:'@',i:w.length-1});
  const cor=[0]; // índice (en fonemas) donde empieza cada sílaba
  if(par.length>1){ let c=0; for(const s of par.slice(0,-1)){ c+=s.length; const k=o.findIndex(x=>x.i>=c); if(k>cor[cor.length-1]&&o.slice(cor[cor.length-1],k).some(x=>esV(x.f))) cor.push(k); } if(!o.slice(cor[cor.length-1]).some(x=>esV(x.f))) cor.pop(); }
  else { let ult=-1; for(let k=0;k<o.length;k++) if(esV(o[k].f)){ if(ult>=0){ let c=ult+1; while(c<k&&esG(o[c].f)&&!(c+1<=k&&(esN(o[c+1].f))&&c>ult+0&&o[c].i>o[ult].i&&c===k-1&&!esN(o[c-1].f))) c++; 
        let g=k; while(g>ult+1&&esG(o[g-1].f)) g--; const cons=[]; for(let q=ult+1;q<g;q++) if(!esG(o[q].f)) cons.push(q);
        let ini; if(!cons.length) ini=(g<k&&esG(o[g].f)&&k-g===1&&g===ult+1)?g:k; else { const z=cons[cons.length-1], y=cons[cons.length-2]; ini=z; if(y!==undefined&&'lrW'.includes(o[z].f)&&'ptkbdgf'.includes(o[y].f)&&!(o[z].f==='l'&&'td'.includes(o[y].f))) ini=y; if(id==='en'&&y!==undefined&&o[y].f==='s'&&'ptk'.includes(o[z].f)) ini=y; }
        cor.push(ini); } ult=k; } }
  return cor.map((c,j)=>{ const fin=cor[j+1]??o.length, tr=o.slice(c,fin); let a=j?tr[0].i:0, b=cor[j+1]!==undefined?o[cor[j+1]].i:wt.length; if(j&&w[a-1]==='h'&&!'csptlnw'.includes(w[a-2]||'')) a--; if(cor[j+1]!==undefined&&w[b-1]==='h'&&!'csptlnw'.includes(w[b-2]||'')) b--;
    return {txt:wt.slice(a,b),f:tr.map(x=>x.f).join(''),ton:tr.some(x=>x.t)}; }); }
// texto -> líneas de sílabas. "_" une palabras, "-" fuerza cortes, "~" alarga la vocal anterior
function lineas(texto,id){ return texto.split('\n').map(l=>{ const S=[];
  for(const tk of l.trim().split(/\s+/)){ if(!tk) continue; if(/^[~]+$/.test(tk)){ for(const _ of tk) S.push(null); continue; }
    let colas=0; const t=tk.replace(/~+$/,m=>{colas=m.length;return ''}); let A=[];
    for(const w of t.split('_')){ const B=silabas(w,id); if(A.length&&B.length){ const u=A.pop(), v=B.shift(); A.push({txt:u.txt+' '+v.txt,f:u.f+v.f,ton:u.ton||v.ton}); } A=A.concat(B); }
    if(A.length){ A[0].ini=!tk.startsWith('-'); A[A.length-1].fin=true; const p=/[.,;:!?…]$/.exec(t); if(p) A[A.length-1].pausa=p[0]; const an=/^[^\p{L}\d]+/u.exec(t), de=/[^\p{L}\d·]+$/u.exec(t); if(an) A[0].txt=an[0].replace(/[-_]/g,'')+A[0].txt; if(de) A[A.length-1].txt+=de[0].replace(/[-_]/g,''); }
    S.push(...A); for(let k=0;k<colas;k++) S.push(null); } return S; }); }

// consonantes: d duración, a articulador (0 labios, 1 punta, 2 dorso), p lugar, A hueco en cm2, v voz, f ruido, fp dónde silba, n nariz, b explosión, vt retraso de voz, r rampa
const K={p:{d:.085,a:0,A:0,v:0,b:.35,vt:.014},t:{y:0.25,d:.085,a:1,p:40.4,A:0,v:0,b:.5,vt:.016},k:{d:.085,a:2,p:26.5,A:0,v:0,b:.5,vt:.03},
b:{d:.065,a:0,A:0,v:.5,b:.1},d:{y:0.25,d:.06,a:1,p:40.4,A:0,v:.5,b:.14},g:{d:.068,a:2,p:26.5,A:0,v:.55,b:.3},
B:{d:.062,a:0,A:.1,v:.5},D:{y:0.3,d:.058,a:1,p:40.6,A:.08,v:.5},Q:{d:.07,a:2,p:26.5,A:.07,v:.5,f:.26},
C:{y:0.55,d:.13,a:1,p:36.3,A:0,A2:.13,v:0,b:.5,f2:.45,fp:39,lb:.5},J:{y:0.55,d:.11,a:1,p:36.3,A:0,A2:.14,v:.4,b:.2,f2:.4,fp:39,lb:.5},
f:{d:.105,a:0,A:.13,v:0,f:.13,fp:43},v:{d:.075,a:0,A:.2,v:.55,f:.14,fp:43},T:{y:0.2,d:.11,a:1,p:41,A:.12,v:0,f:.17,fp:42.6},s:{y:0.3,d:.115,a:1,p:39.2,A:.12,v:0,f:.55,fp:41},z:{y:0.3,d:.08,a:1,p:39.2,A:.15,v:.45,f:.26,fp:41},
S:{y:0.5,d:.115,a:1,p:35.8,A:.15,v:0,f:.5,fp:38.5,lb:.6},Z:{y:0.5,d:.08,a:1,p:35.8,A:.18,v:.45,f:.36,fp:38.5,lb:.6},x:{d:.105,a:2,p:25.5,A:.2,v:0,f:.33,fp:29},h:{d:.07,a:-1,v:0,h:.55},
m:{d:.075,a:0,A:0,v:.85,n:1},n:{y:0.3,d:.07,a:1,p:39.6,A:0,v:.85,n:1},N:{y:0.85,d:.09,a:2,p:32.5,A:0,v:.85,n:1},G:{d:.075,a:2,p:26.5,A:0,v:.85,n:1},
l:{y:0.28,d:.07,a:1,p:39.4,A:.3,v:.8},L:{y:0.85,d:.085,a:2,p:33,A:.2,v:.75},Y:{y:0.9,d:.085,a:2,p:33,A:.12,v:.65,f:.1,fp:36},
r:{y:0.2,d:.026,a:1,p:39.2,A:0,v:.55,r:.018},R:{y:0.12,d:.13,a:1,p:39.2,A:0,v:.8,r:.02,tr:3}};

const KEN={...K,p:{...K.p,d:.115,vt:.05,b:.5,so:.55},t:{...K.t,d:.118,vt:.058,b:.7,so:.6},k:{...K.k,d:.12,vt:.06,b:.65,so:.6},b:{...K.b,b:.2},d:{...K.d,y:.45,b:.32},g:{...K.g,b:.26},l:{...K.l,d:.085}};
function partir(f){ let a=0; while(a<f.length&&!esN(f[a])) a++; let b=a; while(b<f.length&&esN(f[b])) b++; let c=f.slice(b); for(const x of c) if(esN(x)) { c=c.replace(x,''); } return [f.slice(0,a),f.slice(a,b)||'@',c]; }
const suave=x=>x<=0?0:x>=1?1:x*x*(3-2*x);

// notas: [{t,d,m,s:{f,ton}|null,v}] en segundos y número MIDI -> fotogramas de mandos
function cantar(notas,op={}){
  const ing=op.idioma==='en'&&!op.viejo, KK=ing?KEN:K; const G=[],len=notas.length; if(!len) return new Float32Array(HP*4);
  for(const n of notas){ if(n.s||!G.length){ let [a,v,c]=partir(n.s?n.s.f:'a'); if(ing&&v==='u'&&/[tdnszl]$/.test(a)&&!a.endsWith('t')) v='%u'; G.push({t:n.t,fin:n.t+n.d,a,v,c,ton:n.s&&n.s.ton,ns:[n]}); } else { const g=G[G.length-1]; g.fin=n.t+n.d; g.ns.push(n); } }
  // alófonos: b/d/g suaves entre vocales, n que se adapta a lo que viene
  for(let i=0;i<G.length;i++){ const g=G[i],pv=G[i-1],nx=G[i+1],pg=pv&&g.t-pv.fin<.1, ng=nx&&nx.t-g.fin<.1; let prev=pg?(pv.c||pv.v).slice(-1):'';
    const fix=(s,sig)=>{ let r=''; for(let j=0;j<s.length;j++){ let c=s[j]; const z=s[j+1]||sig; if('bdg'.includes(c)&&op.idioma!=='en'&&prev&&!'mnNG'.includes(prev)&&!(c==='d'&&prev==='l')) c='BDQ'['bdg'.indexOf(c)]; if(c==='n'){ if('pbmBf'.includes(z)&&z) c='m'; else if('kgxQw'.includes(z)&&z) c='G'; } r+=c; prev=c; } return r; };
    g.a=fix(g.a,g.v[0]); prev=g.v.slice(-1); g.c=fix(g.c,ng?(nx.a||nx.v)[0]:''); }
  const dic=op.dic||1; const dur=(s,co)=>{ let d=0; for(const c of s) d+=KK[c].d*dic; d=s.length>1?d*.85:d; return (s.length>1&&s.includes('r')?d+.03:d)+(co&&s.endsWith('r')?.024:0); };
  const nF=Math.ceil((notas[len-1].t+notas[len-1].d+.7)*HFR)+2, F=new Float32Array(nF*HP), Vk=[], Cs=[]; let sc=1;
  const cons=(s,t0,t1,sig,co)=>{ const D=dur(s,co)||1, e=(t1-t0)/D*(s.length>1?.85:1); let t=t0; for(let j=0;j<s.length;j++){ if(s[j]==='r'&&j) t+=.03; const k=KK[s[j]], z=s[j+1]||sig; let p=k.p; if('kgQG'.includes(s[j])) p='iejIEyN'.includes(z)&&z?31.5:'ouwOUA'.includes(z)&&z?24.5:26.5; else if(s[j]==='x') p='iejIEyN'.includes(z)&&z?29.5:'ouwOUA'.includes(z)&&z?24.5:26.5; const h1=t+k.d*dic*e; Cs.push({k,c:s[j],p,h0:t,h1,ult:j===s.length-1,ro:s[j+1]==='r'?.014:0}); t=h1; } };
  for(let i=0;i<G.length;i++){ const g=G[i],nx=G[i+1],leg=nx&&nx.t-g.fin<.1, prevLeg=i&&g.t-G[i-1].fin<.1; if(!prevLeg) sc=1;
    const dA=dur(g.a)*sc; if(g.a) cons(g.a,g.t-dA,g.t,g.v[0]); g.ini=g.t-dA; g.frase0=!prevLeg; g.frase1=!leg;
    const T=(leg?nx.t:g.fin)-g.t, co=leg&&!!nx.a, nec=dur(g.c,co)+(leg?dur(nx.a):0); sc=nec>0?Math.min(1.12,(T>.5?.55:.5)*T/nec):1; if(sc>1&&T<.6) sc=1;
    const dC=dur(g.c,co)*sc, fin=leg?nx.t-dur(nx.a)*sc:g.fin+(g.c?.03:0); if(g.c){ cons(g.c,fin-dC,fin,leg?(nx.a||nx.v)[0]:'',co); if(!leg) Cs[Cs.length-1].fi=1; }
    const cv=fin-dC, a=g.t+(g.a?.02:prevLeg?.045:0); let v=g.v, m=[...v]; g.cv=cv; g.sal=fin;
    if(m.length===1) Vk.push([a,cv,VI[v]]);
    else { const pl=m.findIndex(esV), nuc=pl<0?0:pl; let x=a; for(let j=0;j<nuc;j++){ Vk.push([Math.min(x,g.t+.01),g.t+.018,VI[m[j]]]); x=g.t+Math.min(m[j]==='%'?(g.a.endsWith('t')?.04:.05):.085,.3*T); }
      const cola=m.slice(nuc+1), full=cola.filter(esV).length; if(full){ const q=(cv-x)/(m.length-nuc); for(let j=nuc;j<m.length;j++) Vk.push([x+q*(j-nuc)+(j>nuc?.05:0),x+q*(j-nuc+1)-(j<m.length-1?.04:0),VI[m[j]]]); }
      else if(cola.length){ const gl=Math.min(.15,.36*(cv-x)); Vk.push([x,cv-gl,VI[m[nuc]]]); Vk.push([cv-gl*.25,cv,VI[cola[0]]]); } else Vk.push([x,cv,VI[m[nuc]]]); } }
  // vocales
  Vk.sort((a,b)=>a[0]-b[0]); for(let f=0,j=0;f<nF;f++){ const t=f/HFR,o=f*HP; while(j<Vk.length-1&&t>=Vk[j+1][0]) j++; const A=Vk[j],B=Vk[j+1]; F[o+5]=A[2]; F[o+6]=B?B[2]:A[2]; let t1=Math.min(A[1],B?B[0]-.03:1e9); if(B&&B[0]-t1>.22) t1=B[0]-.22; F[o+7]=B&&t>t1?suave((t-t1)/(B[0]-t1)):0; }
  // amplitud, por frases
  for(const g of G){ const z=Math.min(nF-1,Math.ceil((g.sal+.13)*HFR)); for(let f=Math.max(0,Math.floor((g.ini-.03)*HFR));f<=z;f++){ const t=f/HFR; let a=1; if(g.frase0) a*=suave((t-(g.t-(g.a?.06:.0)))/.07); if(g.frase1) a*=g.c?1-suave((t-(g.sal-.04))/.055):1-suave((t-(g.sal-.05))/.14); F[f*HP+1]=Math.max(F[f*HP+1],a*(op.habla?(g.ton?1:.86):1)); } }
  // consonantes
  const pinta=(h0,h1,ri,ro,fn)=>{ for(let f=Math.max(0,Math.ceil((h0-ri)*HFR)),z=Math.min(nF-1,Math.floor((h1+ro)*HFR));f<=z;f++){ const t=f/HFR; fn(f*HP,t<h0?suave(1-(h0-t)/ri):t>h1?suave(1-(t-h1)/ro):1,t); } };
  const gesto=(k,p,h0,h1,r,A,ro=r)=>pinta(h0,h1,r,ro,(o,w)=>{ const b=k.a===0?9:k.a===1?11:14; if(k.a<0) return; if(w>=F[o+b]){ F[o+b]=w; if(k.a===0) F[o+10]=A; else { F[o+b+1]=p; F[o+b+2]=A; } } });
  for(const c of Cs){ const k=c.k, r=k.r||.042, vt=c.k.v===0?(k.vt||0):0, h1=c.h1-vt, e=Math.min(1,(c.h1-c.h0)/k.d);
    if(k.tr){ const n=k.tr,u=(h1-c.h0)/n; pinta(c.h0,h1,.03,.03,(o,w)=>{ if(w*.75>F[o+11]){F[o+11]=w*.75;F[o+12]=c.p;F[o+13]=.3;} }); for(let j=0;j<n;j++) gesto(k,c.p,c.h0+u*(j+.3),c.h0+u*(j+.62),.011,k.A); }
    else if(k.A2!==undefined){ const m=c.h0+(h1-c.h0)*.42; gesto(k,c.p,c.h0,m,r*.8,0); gesto(k,c.p,m+.012,h1,.012,k.A2); pinta(m+.012,h1-.012,.008,.03,(o,w)=>{F[o+17]=Math.max(F[o+17],w*k.f2);F[o+18]=k.fp;}); }
    else gesto(k,c.p,c.h0,h1+(c.fi&&(k.v||k.f)?.075:0),r*(.6+.4*e),k.A,c.ro||undefined);
    if(k.lb) pinta(c.h0,h1,.05,.05,(o,w)=>{ if(w*k.lb>F[o+9]){F[o+9]=w*k.lb;F[o+10]=.55;} });
    if(k.y) pinta(c.h0,h1,.055,.055,(o,w)=>{F[o+20]=Math.max(F[o+20],w*k.y);});
    if(k.n) pinta(c.h0-.012,h1+(c.fi?.08:.012),.055,.05,(o,w)=>{F[o+4]=Math.max(F[o+4],w);});
    if(k.f) pinta(c.h0+.008,h1-.006,.024,c.fi?.06:.022,(o,w)=>{ if(w*k.f>F[o+17]){F[o+17]=w*k.f;F[o+18]=k.fp||102+c.p;} });
    if(k.h) pinta(c.h0,h1,.03,.03,(o,w)=>{F[o+3]=Math.max(F[o+3],w*k.h);F[o+19]=Math.max(F[o+19],w);});
    if(k.b&&k.A2===undefined){ const fp=k.a===0?43:k.a===2?102+c.p:Math.min(43,c.p+2); pinta(h1+.003,h1+.006,.004,.012,(o,w)=>{ if(w*k.b>F[o+17]){F[o+17]=w*k.b;F[o+18]=fp;} }); if(k.v===0) pinta(h1+.008,c.h1,.006,.02,(o,w)=>{F[o+3]=Math.max(F[o+3],w*(k.so||.3));}); }
    pinta(c.h0+(k.v?0:.004),k.v?h1:c.h1-.004,k.v?(c.c==='r'?.012:.03):.016,k.v?(c.ro?.012:.03):.018,(o,w)=>{ F[o+1]*=1-w*(1-k.v*(dic>1&&k.v<.8&&!k.n?.72:1)); if(k.v===0) F[o+19]=Math.max(F[o+19],w*.8); }); }
  // respiraciones antes de las frases
  if(!op.sinAire) G.forEach((g,i)=>{ const h=i?g.ini-G[i-1].sal:.6; if(g.frase0&&h>.42&&g.ini>.35){ const d=Math.min(.34,h*.5); pinta(g.ini-d*.75-.06,g.ini-.1,d*.3,.07,(o,w)=>{ F[o+3]=Math.max(F[o+3],w*.17); F[o+19]=Math.max(F[o+19],w); F[o+8]=Math.max(F[o+8],w*.25); }); } });
  // melodía
  const vib=op.vibrato??1, w0=op.habla?26:36, zt=op.habla?.95:.72; let y=notas[0].m,vy=0,fv=0,j=0,dr=0; let sm=(op.semilla||7)*7919|1; const rnd=()=>{sm^=sm<<13;sm^=sm>>17;sm^=sm<<5;return sm*4.656e-10};
  for(let f=0;f<nF;f++){ const t=f/HFR; while(j<len-1&&t>=notas[j+1].t-.05) { j++; const a=notas[j-1]; if(notas[j].t-(a.t+a.d)>.1&&!op.habla){ y=notas[j].m-(op.arrastre??1.1); vy=0; } }
    const n=notas[j]; let m=n.m; if(op.habla&&n.m2!==undefined) m+=(n.m2-n.m)*Math.min(1,Math.max(0,(t-n.t)/n.d)); vy+=(w0*w0*(m-y)-2*zt*w0*vy)/HFR; y+=vy/HFR; dr+=(rnd()-dr*.5)*.08;
    let vb=0; if(vib>0&&n.d>.36&&!op.habla){ const q=t-n.t-Math.min(.32,.2+n.d*.08); const pr=suave(q/.45)*(1-.4*suave((t-(n.t+n.d-.1))/.15)); fv+=2*Math.PI*(5.35+.35*pr+.12*dr)/HFR; if(q>0) vb=Math.sin(fv)*pr*.46*vib; } else fv=0;
    const o=f*HP, pe=Math.max(F[o+9]*(F[o+10]<.5?1:0),F[o+11],F[o+14])*(F[o+4]>.3?0:1); const s=y+vb+dr*.05-(op.habla?.25:.18)*pe; F[o]=440*Math.pow(2,(s-69)/12);
    const cen=op.centro||60; F[o+2]=Math.max(.12,Math.min(1.05,(op.fuerza??.55)+(m-cen)*.014+(n.v||0)*.2+vb*.05-(1-F[o+1])*.18)); }
  return F; }

// hablar: a cada sílaba le pone duración y entonación
function hablarNotas(texto,id,base=50,vel=1){ const N=[]; let t=.35; for(const S of lineas(texto,id)){ const sil=S.filter(Boolean); let ini=0; sil.forEach((s,i)=>{ const p=s.pausa||(i===sil.length-1?'.':''); let d=(.128+.013*s.f.length+(s.ton?.045:0))/vel; if(p) d*=1.4; const pos=(i-ini); let m=base+2.2-pos*.16+(s.ton?2.1:0), m2=m+(s.ton?.5:-.3); if(p==='?'){m2=m+5.5} else if(p==='.'||p==='!'||p==='…'){ m-=1.6;m2=m-3.2 } else if(p){ m2=m+2 } N.push({t,d,m,m2,s}); t+=d; if(p){ t+=p===','?.2:.42; ini=i+1; } }); if(sil.length) t+=.15; } return N; }
// números, símbolos y siglas -> palabras
function numero(n,id){ const T={es:['cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve','treinta cuarenta cincuenta sesenta setenta ochenta noventa','ciento doscientos trescientos cuatrocientos quinientos seiscientos setecientos ochocientos novecientos',' y ','cien','mil','un millón','millones'],
  ca:['zero u dos tres quatre cinc sis set vuit nou deu onze dotze tretze catorze quinze setze disset divuit dinou vint vint-i-u vint-i-dos vint-i-tres vint-i-quatre vint-i-cinc vint-i-sis vint-i-set vint-i-vuit vint-i-nou','trenta quaranta cinquanta seixanta setanta vuitanta noranta','cent dos-cents tres-cents quatre-cents cinc-cents sis-cents set-cents vuit-cents nou-cents',' ','cent','mil','un milió','milions'],
  en:['zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty','thirty forty fifty sixty seventy eighty ninety','',' ','one hundred','thousand','one million','million']}[id]; const U=T[0].split(' '),D=T[1].split(' '),C=T[2].split(' ');
  if(n<U.length) return U[n]; if(n<30) return 'twenty '+U[n-20]; if(n<100) return D[(n/10|0)-3]+(n%10?T[3]+U[n%10]:''); if(id==='en'&&n<1000) return U[n/100|0]+' hundred'+(n%100?' '+numero(n%100,id):''); if(n===100) return T[4]; if(n<1000) return C[(n/100|0)-1]+(n%100?' '+numero(n%100,id):'');
  if(n<1e6){ const m=n/1000|0; return (m===1&&id!=='en'?'':numero(m,id).replace(/uno$/,'un')+' ')+T[5]+(n%1000?' '+numero(n%1000,id):''); } if(n<1e9){ const m=n/1e6|0; return (m===1?T[6]:numero(m,id)+' '+T[7])+(n%1e6?' '+numero(n%1e6,id):''); } return String(n).split('').map(c=>U[c]).join(' '); }
const LETRAS={es:'a be ce de e efe ge ache i jota ka ele eme ene o pe cu erre ese te u uve doble_uve equis i_griega zeta',ca:'a be ce de e efa ge hac i jota ca ela ema ena o pe cu erra essa te u ve ve_doble ics i_grega zeta',en:'ei bee cee dee ee ef gee eich ai jay kay el em en oh pee kiu ar es tee you vee dabelyu ex wai zee'};
function limpia(x,id){ const S={es:{'%':' por ciento ','€':' euros ','$':' dólares ','&':' y ','+':' más ','=':' igual a ','@':' arroba ','°':' grados '},ca:{'%':' per cent ','€':' euros ','$':' dòlars ','&':' i ','+':' més ','=':' igual a ','@':' arrova ','°':' graus '},en:{'%':' percent ','€':' euros ','$':' dollars ','&':' and ','+':' plus ','=':' equals ','@':' at ','°':' degrees '}}[id], L=LETRAS[id].split(' ');
  return x.replace(/(\d)[.](?=\d{3}\b)/g,'$1').replace(/(\d),(?=\d)/g,id==='en'?'$1 point ':'$1 coma ').replace(/(\d+):(\d\d)/g,id==='en'?'$1 $2':id==='ca'?'$1 i $2':'$1 y $2').replace(/[%€$&+=@°]/g,c=>S[c]).replace(/\d+/g,d=>' '+numero(+d,id)+' ').replace(/[\p{Extended_Pictographic}\u200d\ufe0f*_#~<>|\\/^"“”«»()\[\]{}]/gu,' ').replace(/\p{L}+/gu,w=>(w.length>1&&(!/[aeiouáéíóúàèòüïy]/i.test(w)||(w.length<=4&&w===w.toUpperCase()&&/^[A-Z]+$/.test(w)&&!/[AEIOU].*[AEIOU]|^[A-Z]?[AEIOU]$/.test(w)&&w.length<4)))?w.toLowerCase().split('').map(c=>(L['abcdefghijklmnopqrstuvwxyz'.indexOf(c)]||c).replace('_',' ')).join(' '):w).replace(/ ([.,;:!?])/g,'$1'); }
function idiomaDe(x){ const t=' '+x.toLowerCase().replace(/[^\p{L}'·]+/gu,' ')+' ', n=l=>l.split(' ').filter(w=>t.includes(' '+w+' ')).length; const c=n("i amb és això què però molt jo tu bon dia gràcies sóc soc hola vull tinc una els les dels al nit tot cada fer ets ser meva teva adéu aquí avui demà català casa gat")+(/[çŀ]|l·l|ny|[àèò]| [dlnms]'/.test(t)?1.5:0), e=n("the and is you are i my of to in it that hello what this have be we not with can your for love good"), s=n("y el la los que es en un una por con no me te hola yo tu muy esto pero más está soy qué cómo casa gato lo se mi del como para")+(/[ñ¿¡]/.test(t)?2:0); return e>s&&e>c?'en':c>s?'ca':'es'; }
if(typeof module!=='undefined') module.exports={cantar,lineas,silabas,hablarNotas,HFR,HP};
