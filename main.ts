import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const X=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
let RS,m;
function P(src){
 const ts=[...src.matchAll(X)];let i=0;
 const op=v=>ts[i]?.[5]==v;
 const bn=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=['b',ts[i++][5],a,n()];return a};
 const pr=()=>{
  const t=ts[i++];
  if(t[1])return['l',+t[1]];
  if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
  if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(A),r=[p[0],p[1],q[0],q[1]];RS.push(r);return['g',r,p===q]}
  if(t[4]){
   const w=t[4].toUpperCase(),a=[];
   if(!op('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w];
   for(i++;!op(')');op(',')&&i++)a.push(cm());
   i++;
   return['f',w,a];
  }
  const e=cm();i++;return e;
 };
 const un=()=>{let a=op('-')||op('+')?['n',ts[i++][5],un()]:pr();for(;op('%');i++)a=['p',a];return a};
 const cm=bn(bn(bn(bn(bn(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
 return cm();
}
const Z=Date.UTC(1899,11,30)/864e5;
const[V,J,K,L,M,H,S]=['#VALUE!','#DIV/0!','#N/A','#REF!','#NUM!','#NAME?','#CIRC!'].map(c=>({e:c}));
const fin=x=>x-x?M:x;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:v.e?v:typeof v=='boolean'?+v:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:V;
const T=v=>typeof v=='string'?v:v==null?'':v.e?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v?''+(+v.toPrecision(15)):'0';
const B=v=>typeof v=='boolean'?v:v==null?false:v.e?v:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:V;
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(v,t)=>v??(typeof t=='number'?0:typeof t=='string'?'':false);
const Q=(a,b)=>{
 a=z(a,b);b=z(b,a);
 const d=R(a)-R(b);
 if(!d&&R(a)==1){a=a.toLowerCase();b=b.toLowerCase()}
 return d||(a<b?-1:a>b?1:0);
};
function W(t){
 const C=new Map(),O2=[];
 for(const l of t.split('\n')){
  if(!l)continue;
  const[r,s]=l.split('\t'),[c,w]=A(r),x={c,r:w};
  if(s[0]=='='){RS=[];x.a=P(s.slice(1));x.rs=RS;O2.push(r)}
  else x.v=s[0]=="'"?s.slice(1):({TRUE:true,FALSE:false})[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
  C.set(w*32+c,x);
 }
 const Fm=[...C.values()].filter(x=>x.a),Dp=new Map();
 for(const f of Fm){const d=new Set();for(const q of f.rs)for(const g of Fm)g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3]&&d.add(g);Dp.set(f,d)}
 const Y2=new Set();
 for(const f of Fm){const s=new Set(),q=[...Dp.get(f)];while(q.length){const g=q.pop();if(g==f){Y2.add(f);break}if(!s.has(g)){s.add(g);q.push(...Dp.get(g))}}}
 const g=(c,r)=>{const x=C.get(r*32+c);return!x?null:!x.a?x.v:Y2.has(x)?S:x.v===undefined?x.v=ev(x.a)??0:x.v};
 const rc=n=>n[0]=='g'?n[1]:null;
 const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
 const nm=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of al(q)){if(v?.e)return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(n));if(v.e)return v;o.push(v)}}return o};
 const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||x.e||R(x)!=R(v))continue;const o=Q(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
 const wh=v=>v.e?v:Math.trunc(v);
 const sm=x=>x.reduce((s,y)=>s+y,0);
 const ex=(a,h)=>{const x=nm(a);if(x.e)return x;let m=x.length?x[0]:0;for(const y of x)(h?y>m:y<m)&&(m=y);return m};
 const sd=(a,l)=>{
  const t=T(ev(a[0]));if(t.e)return t;
  const n=a.length==2?wh(N(ev(a[1]))):1;if(n.e)return n;
  if(n<0)return V;
  return l?t.slice(0,n):n==0?'':t.slice(-n);
 };
 const pt=(a,k)=>{
  let n=N(ev(a[0]));if(n.e)return n;
  n=Math.floor(n);
  return n<61||n>2958465?M:+new Date((n+Z)*864e5).toISOString().slice(0,10).split('-')[k];
 };
 const F={__proto__:null,
  SUM:a=>{const x=nm(a);return x.e?x:fin(sm(x))},
  AVERAGE:a=>{const x=nm(a);return x.e?x:x.length?fin(sm(x)/x.length):J},
  MIN:a=>ex(a,0),
  MAX:a=>ex(a,1),
  COUNT:a=>{
   let n=0;
   for(const x of a){
    const q=rc(x);
    if(q){for(const v of al(q))if(typeof v=='number')n++;continue}
    const v=ev(x);
    if(typeof v=='number')n++;
    else if(typeof v=='boolean'||typeof v=='string'&&!N(v).e)n++;
   }
   return n;
  },
  IF:a=>{
    const c=B(ev(a[0]));if(c.e)return c;
   return c?ev(a[1]):a.length==3?ev(a[2]):false;
  },
  VLOOKUP:a=>{
    const v=ev(a[0]);if(v?.e)return v;if(v==null)return K;
   const q=rc(a[1]);if(!q)return V;
   const c=wh(N(ev(a[2])));if(c.e)return c;
   const p=a.length==4?B(ev(a[3])):true;if(p.e)return p;
   if(c<1)return V;
   if(c>q[2]-q[0]+1)return L;
   const k=lk(v,al([q[0],q[1],q[0],q[3]]),p?1:0);
   return k<0?K:g(q[0]+c-1,q[1]+k);
  },
  INDEX:a=>{
    const q=rc(a[0]);if(!q)return V;
   let r=wh(N(ev(a[1])));if(r.e)return r;
   let c=1;
   if(a.length==3){c=wh(N(ev(a[2])));if(c.e)return c}
   else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}
   if(r<1||c<1)return V;
   if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return L;
   return g(q[0]+c-1,q[1]+r-1);
  },
  MATCH:a=>{
    const v=ev(a[0]);if(v?.e)return v;if(v==null)return K;
   const q=rc(a[1]);if(!q)return V;
   let t=1;
   if(a.length==3){t=wh(N(ev(a[2])));if(t.e)return t;t=Math.sign(t)}
   if(q[1]!=q[3]&&q[0]!=q[2])return K;
   const k=lk(v,al(q),t);
   return k<0?K:k+1;
  },
  CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?al(q):[ev(x)]){const t=T(v);if(t.e)return t;s+=t}}return s},
  LEFT:a=>sd(a,1),
  RIGHT:a=>sd(a,0),
  LEN:a=>{const t=T(ev(a[0]));return t.e?t:t.length},
  DATE:a=>{
    const p=[];
   for(const x of a){const v=wh(N(ev(x)));if(v.e)return v;p.push(v)}
   const[y,m,d]=p;
   if(y<1900||y>9999)return M;
   const o=y*12+m-1,z=Math.floor(o/12),s=Date.UTC(z,o-z*12,1)/864e5+d-1-Z;
   return s<61||s>2958465?M:s;
  },
  YEAR:a=>pt(a,0),
  MONTH:a=>pt(a,1),
  DAY:a=>pt(a,2),
 };
 const bn=(op,a,b)=>{
  if(op=='&'){const s=T(a);if(s.e)return s;const t=T(b);return t.e?t:s+t}
  if('<=>'.includes(op[0])){
   if(a?.e)return a;
   if(b?.e)return b;
   const o=Q(a,b);
   return op.includes(o==0?'=':o<0?'<':'>')||op=='<>'&&o!=0;
  }
  const x=N(a);if(x.e)return x;
  const y=N(b);if(y.e)return y;
  if(op!='^')return op=='+'?fin(x+y):op=='-'?fin(x-y):op=='*'?fin(x*y):y==0?J:fin(x/y);
  if(x==0)return y==0?M:y<0?J:0;
  const p=Math.pow(x,y);
  return p!=p?M:fin(p);
 };
 function ev(n){
  const k=n[0],a=n[1],b=n[2];let x;
  return k=='l'?a:k=='g'?n[2]?g(a[0],a[1]):V:k=='m'?H:k=='f'?F[a]?F[a](b):H:k=='p'?((x=N(ev(a))).e?x:x/100):k=='n'?a=='+'?ev(b):((x=N(ev(b))).e?x:x==0?0:-x):bn(a,ev(b),ev(n[3]));
 }
 const fm=v=>v?.e?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):v==null?'0':''+(v||0);
 return O2.map(r=>r+'\t'+fm(g(...A(r)))+'\n').join('');
}
for(const id of fs.readdirSync(I).sort())fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
