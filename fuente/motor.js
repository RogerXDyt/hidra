// ===== HIDRA · motor de voz =====
// Una garganta es un tubo de 44 tramos. El aire va y viene por él en forma de ondas y
// las cuerdas vocales lo empujan. No hay grabaciones: todo lo que suena sale de esta física.
const HN=44, HV=19, HM=28, HC=35000, HP=21, HFR=250;
const VD=VOCALES.map(v=>Float64Array.from(v,Math.sqrt));

// Pulso de las cuerdas vocales (modelo LF) para 28 tensiones, de voz apretada a voz con aire
const LFN=28, LFT=2048, LFE=new Float64Array(LFN*(LFT+2)), LFG=new Float64Array(LFN*(LFT+2));
(()=>{ for(let r=0;r<LFN;r++){
  const Rd=.35+2.35*r/(LFN-1), Ra=(-1+4.8*Rd)/100, Rk=(22.4+11.8*Rd)/100;
  const Rg=Rk*(.5+1.2*Rk)/(4*(.11*Rd-Ra*(.5+1.2*Rk)));
  let tp=1/(2*Rg), te=tp*(1+Rk); if(te>.96){te=.96;tp=te/(1+Rk)}
  const ta=Math.min(Ra,(1-te)*.8), w=Math.PI/tp, sn=Math.sin(w*te), cs=Math.cos(w*te);
  let ep=1/ta; for(let k=0;k<60;k++) ep=(1-Math.exp(-ep*(1-te)))/ta;
  const q=Math.exp(-ep*(1-te)), A2=-((1-q)/ep-(1-te)*q)/(ep*ta);
  let lo=-60, hi=250; for(let k=0;k<70;k++){ const a=(lo+hi)/2, A1=-((a*sn-w*cs)+w*Math.exp(-a*te))/((a*a+w*w)*sn); if(A1+A2>0) lo=a; else hi=a; }
  const al=(lo+hi)/2, b=r*(LFT+2); let s=0,mx=0;
  for(let i=0;i<=LFT+1;i++){ const t=(i%LFT)/LFT;
    LFE[b+i]= t<te ? -Math.exp(al*(t-te))*Math.sin(w*t)/sn : -(Math.exp(-ep*(t-te))-q)/(ep*ta);
    if(i<LFT){s+=LFE[b+i]; LFG[b+i]=Math.max(0,s); mx=Math.max(mx,s);} }
  for(let i=0;i<LFT;i++) LFG[b+i]/=mx; LFG[b+LFT]=LFG[b]; LFG[b+LFT+1]=LFG[b+1];
}})();

const NARIZ=(()=>{ const a=[1,1.6,2.3,2.9,3.2,3.1,2.7,2.3,2.2,2.5,2.9,3.3,3.5,3.4,3.2,3,2.9,2.8,2.7,2.5,2.2,1.9,1.6,1.3,1,.85,.95,1.05]; return Float64Array.from(a); })();

function radiacion(A,fs,o){ // el aire de fuera, visto desde los labios
  const a=Math.sqrt(Math.max(A,.002)/Math.PI), R=1.441, l=2*fs*8*a/(3*Math.PI*HC), D=l*(R+1)+R;
  o[0]=(l*(R-1)-R)/D; o[1]=(-l*(R-1)-R)/D; o[2]=(R-l*(R+1))/D; }

class Garganta{
  constructor(fs,sem=1){
    this.fs=fs; this.R=new Float64Array(HN); this.L=new Float64Array(HN); this.k=new Float64Array(HN); this.dk=new Float64Array(HN); this.c=new Float64Array(HN).fill(1); this.dc=new Float64Array(HN); this.nc=new Float64Array(HM).fill(1);
    this.d=Float64Array.from(VD[7]); this.A=Float64Array.from(VOCALES[7]); this.NR=new Float64Array(HM); this.NL=new Float64Array(HM); this.nk=new Float64Array(HM);
    for(let i=2;i<HM;i++){ this.nk[i]=(NARIZ[i-1]-NARIZ[i])/(NARIZ[i-1]+NARIZ[i]); this.nc[i]=Math.sqrt(1-this.nk[i]**2); }
    this.q=new Float32Array(HP); this.q[0]=120; this.q[5]=this.q[6]=7;
    this.p={L:17.2,brillo:1,aire:.05,tension:0,temblor:1,nasal:0,ganancia:1,pot:0};
    this.sem=(sem*7919+12345)|0; this.gp=0; this.am=1; this.jt=1; this.fase=0; this.lb=new Float64Array(3); this.nb=new Float64Array(3);
    this.lx=0;this.ly=0;this.nx=0;this.ny=0; this.y=new Float64Array(4); this.z=new Float64Array(8); this.og=1; this.piel=0; this.ra=0; this.bq=new Float64Array(10);
    this.pres=new Float32Array(HN); this.estr=0; this.estrPide=false; this.cuerda=0; this.nivel=0; this.mano=null; this.dr=0; this.dr2=0; this.fz=0; this.fl=0;
  }
  filtro(ra){ // pasa-bajos de 4.º orden antes de bajar a la frecuencia de salida
    this.ra=ra; const w=2*Math.PI*Math.min(.45,.36/ra); [.5412,1.3066].forEach((Q,j)=>{ const al=Math.sin(w)/(2*Q), c=Math.cos(w), a0=1+al, b=this.bq, o=j*5;
      b[o]=(1-c)/2/a0; b[o+1]=(1-c)/a0; b[o+2]=b[o]; b[o+3]=-2*c/a0; b[o+4]=(1-al)/a0; });
    radiacion(NARIZ[HM-1],this.fs*ra,this.nb); }
  forma(n){ // de los mandos (lengua, labios, velo...) a la forma del tubo
    const q=this.q,p=this.p,d=this.d,A=this.A,va=VD[q[5]|0],vb=VD[q[6]|0],m=q[7],an=VD[0],ii=VD[2],pal=q[20], sm=1-Math.exp(-n/(this.fs*.003));
    const f1=(F1V[q[5]|0]*(1-m)+F1V[q[6]|0]*m)*17.5/p.L, ab=Math.min(.8,Math.max(0,(q[0]/f1-.82)*.95)+q[8]+p.pot*.07*q[1]);
    const mo=this.mano;
    for(let i=0;i<HN;i++){
      let x=va[i]+(vb[i]-va[i])*m; if(pal>0) x+=(ii[i]-x)*pal; if(ab>0&&i>7) x+=(an[i]-x)*ab; if(i<5) x*=p.brillo*(1-.2*p.pot); else if(i<8) x*=1+(p.brillo-1)*.4;
      if(mo&&i>7){ x+=mo.boca*(i-8)/35*.9; let g=Math.max(0,1-Math.abs(i-mo.p)/8); g=g*g*(3-2*g); x+=(mo.d-x)*g*mo.w; if(i>40) x+=(mo.lab-x)*(i-40)/3*mo.w; if(x<0)x=0; }
      if(q[9]>0&&i>40){ const g=q[9]*(i==43?1:i==42?.85:.3), t=x+(Math.sqrt(q[10])-x)*g; if(t<x)x=t; }
      if(q[11]>0){ let g=(3.4-Math.abs(i-q[12]))/2.7; if(g>0){ g=g>1?1:g*g*(3-2*g); const t=x+(Math.sqrt(q[13])-x)*g*q[11]; if(t<x)x=t; } }
      if(q[14]>0){ let g=(6.5-Math.abs(i-q[15]))/5.6; if(g>0){ g=g>1?1:g*g*(3-2*g); const t=x+(Math.sqrt(q[16])-x)*g*q[14]; if(t<x)x=t; } }
      d[i]+=(x-d[i])*sm; if(d[i]<.0045)d[i]=.0045; A[i]=d[i]*d[i];
    } }
  bloque(o,off,n){
    const q=this.q,p=this.p,A=this.A,R=this.R,L=this.L,k=this.k,dk=this.dk,c=this.c,dc=this.dc,nc=this.nc,d=this.d,NR=this.NR,NL=this.NL,nk=this.nk,bq=this.bq,z=this.z,y=this.y,lb=this.lb,nb=this.nb;
    const ra=HC*HN/p.L/this.fs, fsim=ra*this.fs, st=Math.max(1,n*ra); if(ra!==this.ra) this.filtro(ra);
    this.forma(n);
    for(let i=1;i<HN;i++) { const su=1/(A[i-1]+A[i]); dk[i]=((A[i-1]-A[i])*su-k[i])/st; dc[i]=(2*d[i-1]*d[i]*su-c[i])/st; }
    const velo=Math.min(1,q[4]+p.nasal), An=velo*1.25+1e-6, su=2/(A[HV-1]+A[HV]+An), e1=d[HV-1],e2_=d[HV],e3=Math.sqrt(An),c1=su*e1,c2=su*e2_,c3=su*e3; nk[1]=(An-NARIZ[1])/(An+NARIZ[1]); nc[1]=Math.sqrt(1-nk[1]*nk[1]);
    radiacion(A[HN-1],fsim,lb); const l0=lb[0],l1=lb[1],l2=lb[2],n0=nb[0],n1=nb[1],n2=nb[2];
    const og1=d[HN-1], dog=(og1-this.og)/st, iA=1/d[0], nA=Math.sqrt(NARIZ[HM-1]);
    // fuente: esfuerzo -> tensión de las cuerdas
    const pot=p.pot, esf=q[2]+p.tension+pot*.42; let Rd=2.05-1.45*esf; Rd=Rd<.38?.38:Rd>2.65?2.65:Rd; const rx=(Rd-.35)/2.35*(LFN-1), r0=Math.min(LFN-2,rx|0), rf=rx-r0, T0=r0*(LFT+2), T1=T0+LFT+2;
    const sus=p.sus||0, vz=q[1]*(1-sus)*(.55+.75*Math.max(0,Math.min(1.2,esf))), asp=(q[3]+p.aire*(1-.8*pot)*q[1]*(1.25-.5*esf)+sus*q[1]*.7)*.34, fr=q[17]*(1+.35*pot)*(p.rui||1)*.34*Math.pow(17.2/p.L,2), bl=q[18]>=100, cbl=1-Math.exp(-2*Math.PI*2000/fsim), fp=Math.max(1,Math.min(HN-1,(bl?q[18]-100:q[18])|0)), frm=q[1]>.15?.6:0;
    const i8=1/Math.max(d[8],.3), glo=q[19], mu=.9984, mn=.9935, rg0=.985-glo*.5, rg1=(.38+p.aire*.6)*(1-.45*pot);
    let inc=q[0]*this.jt/fsim, am=this.am*vz, gp=this.gp, s=this.sem, fase=this.fase, lx=this.lx,ly=this.ly,nx=this.nx,ny=this.ny,og=this.og,piel=this.piel,fz=this.fz, e2=0, dr=this.dr;
    if(this.vz0===undefined) this.vz0=vz; let va=this.vz0; const dva=(vz-va)/st;
    for(let j=0;j<n;j++){
      fase+=ra;
      while(fase>=1){ fase-=1;
        gp+=inc; va+=dva;
        if(gp>=1){ gp-=1; s^=s<<13;s^=s>>17;s^=s<<5; const u=s*4.656e-10; s^=s<<13;s^=s>>17;s^=s<<5; const v=s*4.656e-10;
          dr+=(u-dr*.6)*.35; this.jt=1+(u*.0035+dr*.0025)*p.temblor; this.am=1+(v*.03+dr*.02)*p.temblor; inc=q[0]*this.jt/fsim;
          if(this.estrPide){ this.estrPide=false; this.estr+=.045; if(this.estr>=1)this.estr-=1; this.estrArm=true; } }
        const tp=gp*LFT, ti=tp|0, tf=tp-ti, a0=LFE[T0+ti], a1=LFE[T1+ti], ex=(a0+(LFE[T0+ti+1]-a0)*tf)*(1-rf)+(a1+(LFE[T1+ti+1]-a1)*tf)*rf, g=LFG[T0+ti];
        s^=s<<13;s^=s>>17;s^=s<<5; const nz=s*4.656e-10;
        const ga=va>.02?g:.8;
        const src=(ex*va*this.am+nz*asp*(.22+.78*ga))*iA;
        let a=R[0]; R[0]=L[0]*(rg0-rg1*ga*(glo>.5?.6:1))+src;
        for(let i=1;i<HV;i++){ const kk=k[i]+=dk[i], cc=c[i]+=dc[i], b=L[i], r=R[i]; R[i]=(cc*a-kk*b)*mu; L[i-1]=(kk*a+cc*b)*mu; a=r; }
        { const b=L[HV], h=NL[0], pj=c1*a+c2*b+c3*h, r=R[HV]; let e=NR[0]; k[HV]+=dk[HV]; c[HV]+=dc[HV]; L[HV-1]=(e1*pj-a)*mu; R[HV]=(e2_*pj-b)*mu; NR[0]=(e3*pj-h)*mn; a=r;
          if(velo>.002||(e>1e-9||e<-1e-9)){ for(let i=1;i<HM;i++){ const bb=NL[i], r2=NR[i]; NR[i]=(nc[i]*e-nk[i]*bb)*mn; NL[i-1]=(nk[i]*e+nc[i]*bb)*mn; e=r2; }
            const pr=n0*e+n1*nx-n2*ny; nx=e; ny=pr; NL[HM-1]=pr*mn; fz=(e-pr)*nA; } else fz=0; }
        for(let i=HV+1;i<HN;i++){ const kk=k[i]+=dk[i], cc=c[i]+=dc[i], b=L[i], r=R[i]; R[i]=(cc*a-kk*b)*mu; L[i-1]=(kk*a+cc*b)*mu; a=r; }
        const pr=l0*a+l1*lx-l2*ly; lx=a; ly=pr; L[HN-1]=pr*mu; og+=dog;
        if(fr>0){ if(bl) this.fl+=(nz-this.fl)*cbl; const f=(bl?this.fl*1.7:nz)*fr*(1-frm*(1-g)); R[fp]+=f; L[fp-1]-=f*.5; }
        piel+=((R[8]+L[8])*i8-piel)*.018;
        let v=(a-pr)*og+fz+piel*.05;
        // filtro
        let t=bq[0]*v+bq[1]*z[0]+bq[2]*z[1]-bq[3]*z[2]-bq[4]*z[3]; z[1]=z[0];z[0]=v;z[3]=z[2];z[2]=t; v=t;
        t=bq[5]*v+bq[6]*z[4]+bq[7]*z[5]-bq[8]*z[6]-bq[9]*z[7]; z[5]=z[4];z[4]=v;z[7]=z[6];z[6]=t;
        y[0]=y[1];y[1]=y[2];y[2]=y[3];y[3]=t;
        if(this.estrArm&&gp>=this.estr){ this.estrArm=false; for(let i=0;i<HN;i++) this.pres[i]=(R[i]+L[i])/Math.max(d[i],.25)*A[0]; this.cuerda=va>.03?g:(glo>.3?.8:0); }
      }
      const x=fase,a=y[0],b=y[1],h=y[2],e=y[3], v=b+.5*x*(h-a+x*(2*a-5*b+4*h-e+x*(3*(b-h)+e-a)));
      o[off+j]=v*p.ganancia; e2+=v*v;
    }
    this.gp=gp;this.sem=s;this.fase=fase;this.lx=lx;this.ly=ly;this.nx=nx;this.ny=ny;this.og=og1;this.piel=piel;this.fz=fz;this.dr=dr;this.vz0=vz;
    this.nivel=Math.max(Math.sqrt(e2/n),this.nivel*.9);
    if(!(e2<1e9)){ R.fill(0);L.fill(0);NR.fill(0);NL.fill(0);z.fill(0);y.fill(0);this.lx=this.ly=this.nx=this.ny=this.piel=0; }
  }
  // lee los mandos de una partitura de gestos (fotogramas cada 4 ms) en el instante t
  lee(F,t,tr=1){
    const q=this.q, nF=F.length/HP, x=t*HFR; let i=x|0; if(i<0||i>=nF-1){ q[1]=0;q[3]=0;q[17]=0; return false; }
    const u=x-i,a=i*HP,b=a+HP,c=u<.5?a:b; for(let j=0;j<HP;j++) q[j]=F[c+j];
    for(const j of [0,1,2,3,4,17,19,20]) q[j]=F[a+j]+(F[b+j]-F[a+j])*u; q[0]*=tr; return true; }
}
