// ===== HIDRA · banda, sala y mezcla (todo sintetizado, sin muestras) =====
const TAU=Math.PI*2, mf=m=>440*Math.pow(2,(m-69)/12);
// tipos: a = suma de parciales, s = sierra filtrada, k = cuerda pulsada, p = percusión
const INST={
 piano:{t:'a',g:.2,rel:.18,rv:.16,par:[[1,1,2.6],[2.001,.62,1.9],[3.005,.36,1.3],[4.01,.22,.95],[5.02,.13,.7],[6.03,.09,.5],[7.05,.05,.35],[1.0035,.5,3.4]],at:.003,br:1,mz:.05},
 epiano:{t:'a',g:.24,rel:.22,rv:.2,par:[[1,1,2.4],[2,.22,1.1],[3,.07,.6],[7,.05,.12],[14,.05,.05],[1.004,.35,2.8]],at:.004,br:.8},
 campana:{t:'a',g:.17,rel:.9,rv:.4,par:[[1,1,1.9],[2.76,.55,.9],[5.4,.3,.42],[8.93,.14,.2],[1.003,.4,2.2]],at:.001},
 marimba:{t:'a',g:.3,rel:.2,rv:.2,par:[[1,1,.34],[3.93,.32,.13],[9.2,.1,.05]],at:.001},
 organo:{t:'a',g:.1,rel:.07,rv:.24,sos:1,par:[[.5,.6,9],[1,1,9],[1.5,.35,9],[2,.6,9],[3,.32,9],[4,.24,9],[6,.1,9]],at:.012},
 flauta:{t:'a',g:.2,rel:.1,rv:.32,sos:1,vib:1,par:[[1,1,9],[2,.22,9],[3,.1,9]],at:.06},
 cuerdas:{t:'s',g:.072,at:.22,rel:.42,rv:.36,fc:1900,det:.0045,os:3,an:.8}, coro:{t:'s',g:.06,at:.3,rel:.5,rv:.45,fc:900,det:.006,os:3,an:.9},
 metal:{t:'s',g:.12,at:.035,rel:.12,rv:.2,fc:900,env:2600,ed:.25,det:.003,os:2}, acordeon:{t:'s',g:.085,at:.03,rel:.08,rv:.14,fc:2600,det:.0055,os:2,pul:.32},
 lead:{t:'s',g:.12,at:.008,rel:.12,rv:.25,fc:2200,env:2200,ed:.3,det:.004,os:2,pul:.5}, bajoS:{t:'s',g:.3,at:.004,rel:.06,rv:.02,fc:220,env:1100,ed:.18,det:.001,os:1,sub:.8},
 sint:{t:'s',g:.085,at:.005,rel:.16,rv:.24,fc:700,env:3200,ed:.16,det:.006,os:2,an:.5},
 guitarra:{t:'k',g:1.15,rel:.09,rv:.16,dec:2.6,br:.45,pk:.18}, nailon:{t:'k',g:1.3,rel:.08,rv:.18,dec:2.2,br:.28,pk:.27}, arpa:{t:'k',g:1.1,rel:.5,rv:.34,dec:3.4,br:.36,pk:.4},
 bajo:{t:'k',g:1.15,rel:.07,rv:.03,dec:3,br:.16,pk:.12}, pizz:{t:'k',g:1.5,rel:.05,rv:.3,dec:.35,br:.3,pk:.3}, dist:{t:'k',g:.17,rel:.05,rv:.1,dec:5,br:.6,pk:.15,ds:14},
 bombo:{t:'p',g:.85,f0:155,f1:47,fd:.032,d:.2,cl:.3}, bomboE:{t:'p',g:.9,f0:190,f1:44,fd:.045,d:.32,cl:.35}, caja:{t:'p',g:.42,f0:240,f1:178,fd:.02,d:.075,ns:.9,nd:.12,hp:.35,rv:.14}, aro:{t:'p',g:.3,f0:900,f1:820,fd:.01,d:.022,ns:.25,nd:.018,hp:.5,rv:.15},
 hh:{t:'p',g:.2,ns:1,nd:.03,hp:.9,pn:.25}, hha:{t:'p',g:.12,ns:1,nd:.2,hp:.9,pn:.25}, plato:{t:'p',g:.17,ns:1,nd:.95,hp:.82,rv:.25,pn:-.2}, tom:{t:'p',g:.5,f0:170,f1:98,fd:.05,d:.2,ns:.1,nd:.05,hp:.2,rv:.15},
 palma:{t:'p',g:.42,ns:1,nd:.045,bp:1500,rep:3,rv:.22,pn:-.15}, palmaF:{t:'p',g:.4,ns:1,nd:.026,bp:1900,rv:.18,pn:.3}, maraca:{t:'p',g:.16,ns:1,nd:.035,hp:.85,at:.012,pn:-.35}, cajon:{t:'p',g:.6,f0:130,f1:82,fd:.02,d:.09,ns:.3,nd:.03,hp:.3,rv:.08},
 cascabel:{t:'p',g:.24,ns:.5,nd:.07,hp:.92,met:[4180,5230,6410,7690,9120],d:.1,rv:.2,pn:.35}, pandereta:{t:'p',g:.15,ns:.7,nd:.06,hp:.85,met:[5100,6700,8300],d:.07,rv:.16,pn:-.3}, triangulo:{t:'p',g:.08,met:[3900,6120,8450],d:.7,rv:.3,pn:.4}, timbal:{t:'p',g:.6,f0:100,f1:74,fd:.04,d:.5,cl:.1,rv:.3}
};
class Banda{
  constructor(fs){ this.fs=fs; this.v=[]; this.s=987654321; this.buf=[]; this.vol=1; this.tr=0; }
  calla(){ for(const n of this.v) if(n.b) this.buf.push(n.b); this.v=[]; }
  nota(nom,m,d,vel=.8,pan=0){ const I=INST[nom],fs=this.fs; if(!I) return; if(this.v.length>70) return;
    const n={I,m,vel,i:0,fin:Math.max(1,d*fs|0),e:0,pan:Math.max(-1,Math.min(1,(I.pn||0)+pan)),vivo:true}; const f=I.t==='p'?0:mf(m+this.tr);
    if(I.t==='a'){ n.o=[]; const alt=Math.max(.35,1-Math.max(0,m-60)*.013); for(const [r,a,dc] of I.par){ if(f*r>fs*.45) continue; const w=TAU*f*r/fs; n.o.push(Math.cos(w),Math.sin(w),1,0,a*Math.pow(vel,I.br&&r>1.5?1+.25*r*I.br:1),I.sos?1:Math.exp(-1/(fs*dc*alt*Math.pow(2,(60-m)/30)))); } n.o=Float64Array.from(n.o); n.rl=Math.exp(-1/(fs*I.rel*.35)); }
    else if(I.t==='s'){ n.f=f/fs; n.ph=[...Array(I.os+1)].map(()=>Math.random()); n.z1=n.z2=n.y1=n.y2=0; n.rl=Math.exp(-1/(fs*I.rel*.4)); }
    else if(I.t==='k'){ const L=fs/f-.5-(I.br<.3?.3:0); n.L=L|0; n.fr=L-n.L; const b=n.b=this.buf.pop()||new Float64Array(2048); if(n.L>2040){n.L=2040;} let lp=0; const br=Math.min(.95,I.br*(.55+.65*vel)); for(let i=0;i<=n.L+1;i++){ lp+=(this.rnd()-lp)*br; b[i]=lp; } const pk=Math.max(1,n.L*I.pk|0); for(let i=n.L;i>=pk;i--) b[i]-=b[i-pk]*.85; let md=0; for(let i=0;i<=n.L;i++) md+=b[i]; md/=n.L+1; let pw=0; for(let i=0;i<=n.L;i++){ b[i]-=md; pw+=b[i]*b[i]; } pw=.16/Math.sqrt(pw/(n.L+1)+1e-9); for(let i=0;i<=n.L+1;i++) b[i]*=pw; n.p=0; n.lz=0; n.g=Math.pow(.001,1/(f*I.dec*Math.pow(2,(55-m)/40))); n.rl=Math.exp(-1/(fs*I.rel*.4)); n.amp=1; }
    else { n.ph=0; n.nz=0; n.b1=n.b2=0; if(I.met) n.mt=I.met.map(q=>q*TAU/fs); n.fin=(Math.max(I.d||0,I.nd||0)*7+.03)*fs; }
    this.v.push(n); }
  rnd(){ let s=this.s; s^=s<<13;s^=s>>17;s^=s<<5; this.s=s; return s*4.656e-10; }
  render(L,R,S,off,N){ const fs=this.fs; for(const n of this.v){ const I=n.I, gl=I.g*n.vel*this.vol*Math.min(1,1-n.pan)*.9, gr=I.g*n.vel*this.vol*Math.min(1,1+n.pan)*.9, rv=(I.rv||0)*I.g*n.vel*this.vol;
      if(I.t==='a'){ const o=n.o, at=1/(I.at*fs); for(let j=0;j<N;j++){ let x=0; for(let k=0;k<o.length;k+=6){ const c=o[k],s=o[k+1],a=o[k+2],b=o[k+3]; o[k+2]=(a*c-b*s)*o[k+5]; o[k+3]=(a*s+b*c)*o[k+5]; x+=o[k+3]*o[k+4]; } n.e=n.i<n.fin?Math.min(1,n.e+at):n.e*n.rl; if(I.vib) x*=1+.08*Math.sin(n.i*TAU*5/fs); x*=n.e; n.i++; L[off+j]+=x*gl;R[off+j]+=x*gr;S[off+j]+=x*rv; } if(n.i>n.fin&&n.e<.0008) n.vivo=false; if(!I.sos&&n.i>fs*9) n.vivo=false; }
      else if(I.t==='s'){ const at=1/(I.at*fs), an=I.an||0; for(let j=0;j<N;j++){ n.e=n.i<n.fin?Math.min(1,n.e+at):n.e*n.rl; let x=0,x2=0; for(let k=0;k<I.os;k++){ const f=n.f*(1+(k-(I.os-1)/2)*I.det*2); let p=n.ph[k]+f; if(p>=1)p-=1; n.ph[k]=p; let v=2*p-1; if(p<f){const t=p/f;v-=t+t-t*t-1}else if(p>1-f){const t=(p-1)/f;v-=t*t+t+t+1} if(I.pul){ let q=p+I.pul; if(q>=1)q-=1; let w=2*q-1; if(q<f){const t=q/f;w-=t+t-t*t-1}else if(q>1-f){const t=(q-1)/f;w-=t*t+t+t+1} v-=w; } x+=v; x2+=k&1?-v:v; }
            if(I.sub){ n.ph[I.os]+=n.f; if(n.ph[I.os]>=1)n.ph[I.os]-=1; x=x*.5+Math.sin(TAU*n.ph[I.os])*I.sub; } const fc=I.fc*(.6+.5*n.vel)+(I.env?I.env*n.vel*Math.exp(-n.i/(fs*I.ed)):0), g=Math.min(.9,TAU*fc/fs); n.z1+=(x-n.z1)*g; n.z2+=(n.z1-n.z2)*g; const e=n.e; n.y1+=(x2-n.y1)*g; n.y2+=(n.y1-n.y2)*g; const v=n.z2*e, w=n.y2*e*an*.5; n.i++; L[off+j]+=(v+w)*gl;R[off+j]+=(v-w)*gr;S[off+j]+=v*rv; } if(n.i>n.fin&&n.e<.0008) n.vivo=false; }
      else if(I.t==='k'){ const b=n.b,Ln=n.L,br=I.br>.4?.5:.42; for(let j=0;j<N;j++){ const p=n.p, q=p+1>Ln?0:p+1, r=q+1>Ln?0:q+1; const v=b[p]*(1-0)+0, d=b[q]*n.fr+b[p]*(1-n.fr); const y=(d*(1-br)+n.lz*br)*n.g; n.lz=d; b[p]=0; const wr=p; b[wr]=y; n.p=q; if(n.i>=n.fin) n.amp*=n.rl; let x=v*n.amp; if(I.ds) x=Math.tanh(x*I.ds); n.i++; L[off+j]+=x*gl;R[off+j]+=x*gr;S[off+j]+=x*rv; } if((n.i>n.fin&&n.amp<.0008)||n.i>fs*10){ n.vivo=false; this.buf.push(b); } }
      else { const hp=I.hp||0; for(let j=0;j<N;j++){ const t=n.i/fs; let x=0; if(I.f0){ n.ph+=(I.f1+(I.f0-I.f1)*Math.exp(-t/I.fd))/fs; x+=Math.sin(TAU*n.ph)*Math.exp(-t/I.d); if(I.cl&&t<.004) x+=this.rnd()*I.cl; } if(I.ns){ const w=this.rnd(); let e=Math.exp(-t/I.nd); if(I.at) e*=Math.min(1,t/I.at); if(I.rep) e=t<.034?Math.exp(-(t%.0115)/.004):Math.exp(-(t-.034)/I.nd); let y; if(I.bp){ const f=TAU*I.bp/fs; n.b1+=f*n.b2; const h=w-n.b1-.6*n.b2; n.b2+=f*h; y=n.b2*1.3; } else { n.nz+=(w-n.nz)*(1-hp); y=w-n.nz; } x+=y*e*I.ns; } if(n.mt){ let m=0; for(let k=0;k<n.mt.length;k++) m+=Math.sin(n.mt[k]*n.i+k); x+=m/n.mt.length*Math.exp(-t/I.d); } n.i++; L[off+j]+=x*gl;R[off+j]+=x*gr;S[off+j]+=x*rv; } if(n.i>n.fin) n.vivo=false; }
    } if(this.v.some(n=>!n.vivo)) this.v=this.v.filter(n=>n.vivo); }
}
class Sala{ // eco de sala: 8 retardos que se realimentan entre sí
  constructor(fs){ const k=fs/48000; this.D=[1423,1777,2137,2503,2903,3301,3659,4127].map(x=>x*k|0); this.b=this.D.map(d=>new Float32Array(d)); this.i=new Int32Array(8); this.lp=new Float64Array(8); this.x=new Float64Array(8); this.pre=new Float32Array(fs*.024|0); this.pi=0; this.fs=fs; this.hp=0; this.pon(2.1,.42); }
  pon(seg,osc){ this.g=this.D.map(d=>Math.pow(.001,d/this.fs/seg)); this.osc=osc; }
  render(S,L,R,off,N,vol){ const x=this.x,lp=this.lp,b=this.b,D=this.D,ix=this.i,g=this.g,o=this.osc; for(let j=0;j<N;j++){ const pr=this.pre[this.pi]; this.pre[this.pi]=S[off+j]; if(++this.pi>=this.pre.length) this.pi=0; this.hp+=(pr-this.hp)*.02; const e=pr-this.hp;
      for(let k=0;k<8;k++){ const v=b[k][ix[k]]; lp[k]+=(v-lp[k])*(1-o); x[k]=lp[k]*g[k]; } L[off+j]+=(x[0]-x[2]+x[4]-x[6]+x[1]*.5)*vol; R[off+j]+=(x[1]-x[3]+x[5]-x[7]+x[0]*.5)*vol;
      let s=0; for(let k=0;k<8;k++) s+=x[k]; s*=.25; for(let k=0;k<8;k++){ b[k][ix[k]]=e*.35+x[(k+1)&7]-s; if(++ix[k]>=D[k]) ix[k]=0; } } }
}
class Motor{ // junta gargantas, banda y sala
  constructor(fs,max=6){ this.fs=fs; this.g=[...Array(max)].map((_,i)=>new Garganta(fs,i*3+1)); this.niv=this.g.map(()=>({e:0,vol:1,pan:0,on:false,hp:0,h2:0})); this.B=new Banda(fs); this.S=new Sala(fs); this.c=null; this.t=0; this.suena=false; this.ie=0; this.tr=0; this.volV=1; this.volB=.8; this.eco=.5; this.lim=1; this.vivo=null; this.tmp=new Float32Array(64); this.s=new Float32Array(4096); this.bl=new Float32Array(4096); this.br=new Float32Array(4096); this.des=0; }
  carga(c){ this.c=c; this.busca(0); }
  busca(t){ this.t=Math.max(0,t); this.ie=0; const E=this.c?this.c.banda:[]; while(this.ie<E.length&&E[this.ie][0]<this.t-.002) this.ie++; this.B.calla(); }
  render(L,R,N){ const fs=this.fs,s=this.s,tmp=this.tmp; L.fill(0);R.fill(0); s.fill(0,0,N); this.bl.fill(0,0,N); this.br.fill(0,0,N);
    for(let off=0;off<N;off+=64){ const n=64, act=this.suena&&this.c, tr=Math.pow(2,this.tr/12);
      if(act){ const E=this.c.banda, t2=this.t+n/fs; this.B.tr=this.tr; while(this.ie<E.length&&E[this.ie][0]<t2){ const e=E[this.ie++]; this.B.nota(e[1],e[2],e[3],e[4],e[5]||0); } }
      this.B.vol=this.volB*(act&&this.c.gb||1); this.B.render(this.bl,this.br,s,off,n);
      for(let k=0;k<this.g.length;k++){ const g=this.g[k],m=this.niv[k]; let hay=false; if(this.vivo&&k===0){ g.q.set(this.vivo); hay=true; } else if(act&&this.c.voces[k]&&m.on) hay=g.lee(this.c.voces[k],this.t,tr); if(!hay){ g.q[1]=g.q[3]=g.q[17]=0; if(g.nivel<1e-5&&!m.on){ continue; } }
        g.bloque(tmp,0,n); // nivelador: iguala vocales fuertes y flojas
        let p=0; for(let j=0;j<n;j++) p+=tmp[j]*tmp[j]; p=Math.sqrt(p/n); m.e+=(p-m.e)*(p>m.e?.22:.012); const G=.2/Math.max(.2,Math.pow(m.e/.32,.62)*.32+.02)*m.vol*this.volV, a=(m.pan+1)*Math.PI/4, gl=Math.cos(a)*1.3, gr=Math.sin(a)*1.3, ec=this.eco*.55; if(m.G===undefined){m.G=G;m.b1=m.b2=0;} const pot=g.p.pot, dv=1+1.5*pot, nv=1/Math.tanh(dv); const dG=(G-m.G)/n;
        for(let j=0;j<n;j++){ m.G+=dG; let v=tmp[j]; m.hp+=(v-m.hp)*.011; v-=m.hp; v*=m.G; if(pot>0){ m.b1+=.39*m.b2; const h=v-m.b1-.9*m.b2; m.b2+=.39*h; v=Math.tanh((v+m.b2*pot)*dv)*nv; } if(v>1.1)v=1.1; else if(v<-1.1)v=-1.1; L[off+j]+=v*gl; R[off+j]+=v*gr; s[off+j]+=v*ec; } m.G=G; }
      if(act){ this.t+=n/fs; if(this.t>this.c.dur){ if(this.bucle) this.busca(0); else { this.suena=false; this.fin=true; } } } }
    for(let j=0;j<N;j++){ L[j]+=this.bl[j]; R[j]+=this.br[j]; }
    this.S.render(s,L,R,0,N,.5+this.eco*.5);
    let lim=this.lim; for(let j=0;j<N;j++){ const p=Math.max(Math.abs(L[j]),Math.abs(R[j])), q=p*lim>.86?.86/p:1; lim=q<lim?lim+(q-lim)*.3:lim+(1-lim)*.00012; let a=L[j]*lim,b=R[j]*lim; L[j]=a>.97?.97:a<-.97?-.97:a; R[j]=b>.97?.97:b<-.97?-.97:b; } this.lim=lim; }
}
