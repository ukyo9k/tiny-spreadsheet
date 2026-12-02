import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=x=>({e:x}),X=v=>v?.e,F=Math.floor,N=x=>isFinite(x)?x:TH(v4),M=v=>v===+v,S=v=>v===v+'',W=v=>v===!0||v===!1,TH=v=>{throw v};
const v0=E('#VALUE!'),v1=E('#N/A'),v2=E('#REF!'),v3=E('#DIV/0!'),v4=E('#NUM!'),v5=E('#NAME?'),v6=E('#CIRC!');
const Y=(y,m,n)=>{const d=new Date(0);d.setUTCFullYear(y,m-1,n);return F((+d+2209161600000)/864e5)};
const Z=z=>{const d=new Date((z-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const k=s=>{const t=[];let m;R.lastIndex=0;while(m=R.exec(s))t.push(m);return t};
function p(s){const t=k(s),d=[];let i=0;const o=v=>t[i]&&t[i][5]==v,b=(n,a)=>()=>{let x=n();while(t[i]&&a.includes(t[i][5]))x=[7,t[i++][5],x,n()];return x},r=()=>{const x=t[i++];if(x[1])return[0,+x[1]];if(x[2])return[0,x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const[a,c]=x[3].replaceAll('$','').split(':').map(q=>[q.charCodeAt(0)-64,+q.slice(1)]);const y=c?[2,a[0],a[1],c[0],c[1]]:[1,a[0],a[1]];d.push(y);return y}if(x[4]){const w=x[4].toUpperCase();if(o('(')){i++;const a=[];if(!o(')')){a.push(m());while(o(',')){i++;a.push(m())}}i++;return[6,w,a]}return w=='TRUE'?[0,true]:w=='FALSE'?[0,false]:[3,w]}if(x[5]=='('){const a=m();i++;return a}throw 0},u=()=>o('-')||o('+')?[4,t[i++][5],u()]:r(),q=()=>{let a=u();while(o('%')){i++;a=[5,a]}return a},m=b(b(b(b(b(q,'^'),'*/'),'+-'),'&'),'=<><><=>=');return[m(),d]}
function w(s){const L=new Map(),G=[];for(const ln of s.trim().split('\n')){const[rf,ct]=ln.split('\t'),x={c:rf.charCodeAt(0)-64,r:+rf.slice(1),f:rf};if(ct[0]=='='){try{const z=p(ct.slice(1));x.a=z[0];x.d=z[1]}catch(e){x.a=null;x.d=[];x.v=0}G.push(x)}else x.v=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:ct&&+ct==ct?+ct:ct;L.set(x.r*32+x.c,x)}
const Q=[...L.values()].filter(x=>x.a);
for(const y of Q){const o=new Set();for(const n of y.d){if(n[0]==1){const g=L.get(n[2]*32+n[1]);if(g?.a)o.add(g)}else for(const g of Q)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}y.e=[...o]}
let C=new Set();for(const y of Q){const sn=new Set(y.e);for(const v of sn)for(const z of v.e)sn.add(z);if(sn.has(y))C.add(y)}
const J=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>M(v)?v:v==null?0:W(v)?(v?1:0):(m=>m?m[2]=='%'?+m[1]/100:+m[1]:TH(v0))(J.exec(v));
const t=v=>S(v)?v:v==null?'':W(v)?(v?'TRUE':'FALSE'):(q=>q==0?'0':''+(+q.toPrecision(15)))(v);
const o=v=>W(v)?v:v==null?false:M(v)?v!=0:(q=>q=='TRUE'?true:q=='FALSE'?false:TH(v0))(v);
const r=v=>M(v)?0:S(v)?1:2;
const y=(a,b)=>{a??=M(b)?0:S(b)?'':false;b??=M(a)?0:S(a)?'':false;const x=r(a),z=r(b);if(x!=z)return x<z?-1:1;if(x==1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}return a<b?-1:a>b?1:0};
const g=q=>q[0]==2?q:q[0]==1?[2,q[1],q[2],q[1],q[2]]:null;
const h=(q,t)=>{const o=[];for(let z=q[2];z<=q[4];z++)for(let x=q[1];x<=q[3];x++)o.push(V(x,z,t));return o};
const V=(c,r,t)=>{const x=L.get(r*32+c);if(!x||!x.a)return x?x.v:null;if(C.has(x))return t?TH(v6):v6;if(x.v==null){try{x.v=e(x.a)}catch(y){x.v=y}}if(t&&X(x.v))throw x.v;return x.v};
const m=a=>{const o=[];for(const q of a){const z=g(q);if(z){for(const v of h(z,1))if(M(v))o.push(v)}else o.push(n(e(q)))}return o};
const j=(v,l,ty)=>{let f=-1;for(let q=0;q<l.length;q++){const x=l[q];if(x==null||X(x)||r(x)!=r(v))continue;const o=y(x,v);if(!ty){if(!o)return q}else if(ty>0?o<=0:o>=0)f=q;else break}return f};
const A2=f=>a=>f(m(a));
const U2=a=>Math.trunc(n(e(a)));
const q=(a,lf)=>{const s=t(e(a[0])),z=a.length==2?U2(a[1]):1;return lf?s.slice(0,z):z==0?'':s.slice(-z)};
const P=(a,kk)=>{const z=F(n(e(a[0])));if(z<61||z>2958465)throw v4;return Z(z)[kk]};
const A={SUM:A2(x=>N(x.reduce((s,y)=>s+y,0))),AVERAGE:A2(x=>N(x.reduce((s,y)=>s+y,0)/x.length)),MIN:A2(x=>x.length?Math.min(...x):0),MAX:A2(x=>x.length?Math.max(...x):0),COUNT:a=>{let z=0;for(const x of a){const q=g(x);if(q){for(const v of h(q,0))if(M(v))z++}else{let v;try{v=e(x)}catch(y){continue}if(M(v)||W(v)||S(v)&&J.test(v))z++}}return z},IF:a=>o(e(a[0]))?e(a[1]):a.length==3?e(a[2]):false,VLOOKUP:a=>{const v=e(a[0]);const z=g(a[1]);if(!z)throw v0;const c=U2(a[2]);if(c<1)throw v0;if(c>z[3]-z[1]+1)throw v2;const w=a.length==4?o(e(a[3])):true;const k=j(v,h([2,z[1],z[2],z[1],z[4]],0),w?1:0);if(k<0)throw v1;return V(z[1]+c-1,z[2]+k,1)},INDEX:a=>{const z=g(a[0]);if(!z)throw v0;let zr=U2(a[1]);let zc=1;if(a.length==3)zc=U2(a[2]);else if(z[2]==z[4]&&z[3]>z[1]){zc=zr;zr=1}if(zr<1||zc<1)throw v0;if(zr>z[4]-z[2]+1||zc>z[3]-z[1]+1)throw v2;return V(z[1]+zc-1,z[2]+zr-1,1)},MATCH:a=>{const v=e(a[0]);const z=g(a[1]);if(!z)throw v0;let ty=1;if(a.length==3)ty=Math.sign(U2(a[2]));const k=j(v,h(z,0),ty);if(k<0)throw v1;return k+1},CONCAT:a=>{let s='';for(const x of a){const q=g(x);for(const v of q?h(q,1):[e(x)])s+=t(v)}return s},LEFT:a=>q(a,1),RIGHT:a=>q(a,0),LEN:a=>t(e(a[0])).length,DATE:a=>{const[yy,mm,dd]=a.map(U2);if(yy<1900||yy>9999)throw v4;const z=yy*12+mm-1,ff=F(z/12),s=Y(ff,z-ff*12+1,dd);if(s<61||s>2958465||s!=s)throw v4;return s},YEAR:a=>P(a,0),MONTH:a=>P(a,1),DAY:a=>P(a,2)};
function B(op,a,b){if(op=='&')return t(a)+t(b);if('=<><><=>='.includes(op)){const d=y(a,b);return op=='='?d==0:op=='<>'?d!=0:op=='<'?d<0:op=='>'?d>0:op=='<='?d<=0:d>=0}const x=n(a),z=n(b);if(op!='^'){if(op=='/'&&z==0)throw v3;return N(op=='+'?x+z:op=='-'?x-z:op=='*'?x*z:x/z)}if(x==0){if(z==0)throw v4;if(z<0)throw v3}const w=x**z;if(w!=w)throw v4;return N(w)}
function e(z){switch(z[0]){case 0:return z[1];case 1:return V(z[1],z[2],1);case 2:throw v0;case 3:throw v5;case 4:{const v=e(z[2]);return z[1]=='+'?v:-n(v)||0}case 5:return n(e(z[1]))/100;case 6:{const f=A[z[1]];if(!f)throw v5;return f(z[2])}case 7:return B(z[1],e(z[2]),e(z[3]))}}
const i=v=>X(v)?v.e:W(v)?(v?'TRUE':'FALSE'):S(v)?'"'+v+'"':String(v||0);
return G.map(x=>x.f+'\t'+i(V(x.c,x.r,0))+'\n').join('')}
for(const id of b(I).sort()){let t='',o='';try{t=c(I+'/'+id+'/workbook.txt','utf8');o=w(t)}catch(e){o=(t.match(/^\w+\t=.*$/gm)||[]).map(l=>l.split('\t')[0]+'\t0\n').join('')}a(O+'/'+id,{recursive:!0});d(O+'/'+id+'/values.txt',o)}
