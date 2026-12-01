import{mkdirSync as A,readdirSync as B,readFileSync as C,writeFileSync as D}from'node:fs';
const{MAKEFUN_INPUT_DIR:F='/input',MAKEFUN_OUTPUT_DIR:G='/output'}=process.env;
const H={e:'#DIV/0!'},I={e:'#VALUE!'},J={e:'#REF!'},K={e:'#NAME?'},L={e:'#N/A'},M={e:'#NUM!'},N={e:'#CIRC!'};
const O=v=>v!==null&&typeof v=='object';
const fl=Math.floor,tr=Math.trunc;
const P=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/;
function Q(v){if(typeof v!=='string')return O(v)?v:v===null?0:typeof v=='number'?v:+v;let s=v.trim();if(!P.test(s))return I;return s.endsWith('%')?+s.slice(0,-1)/100:+s}
function R(v){if(typeof v=='number')return ''+ +v.toPrecision(15);if(typeof v=='string')return v;if(O(v))return v;return v===null?'':v?'TRUE':'FALSE'}
function S(v){if(typeof v!=='string')return O(v)?v:v===null?false:typeof v=='boolean'?v:v!==0;let s=v.toLowerCase();return s=='true'?true:s=='false'?false:I}
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const df=(x,y)=>x===null?(typeof y=='number'?0:typeof y=='string'?'':false):x;
function T(a,b){if(a===null&&b===null)return 0;a=df(a,b);b=df(b,a);let c=rk(a),d=rk(b);if(c!==d)return c<d?-1:1;if(c===0)return a<b?-1:a>b?1:0;if(c===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a===b?0:a?1:-1}
function U(y,m,d){y-=m<=2?1:0;let e=fl(y/400),o=y-e*400,p=(((m+9)%12)+12)%12;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*p+2)/5)+d-1-719468}
function V(z){z+=719468;let e=fl(z/146097),o=z-e*146097,t=fl((o-fl(o/1460)+fl(o/36524)-fl(o/146096))/365),i=o-(365*t+fl(t/4)-fl(t/100)),p=fl((5*i+2)/153),m=p+(p<10?3:-9);return[t+e*400+(m<=2?1:0),m,i-fl((153*p+2)/5)+1]}
const W=/\s+|(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Za-z]\$?\d+)|([A-Za-z][A-Za-z0-9_.]*)|(<=|>=|<>|[=<>+\-*/^%&,():])/g;
function X(s){let o=[],j='';for(let m of s.matchAll(W)){j+=m[0];if(m[1]!==undefined)o.push([0,+m[1]]);else if(m[2]!==undefined)o.push([1,m[2].slice(1,-1)]);else if(m[3]!==undefined){let g=m[3].replace(/\$/g,'').toUpperCase();o.push([2,g.charCodeAt(0)-65,+g.slice(1)])}else if(m[4]!==undefined)o.push([3,m[4]]);else if(m[5]!==undefined)o.push([4,m[5]])}return j===s?o:null}
let Y=[],Z=0;
function eat(v){let t=Y[Z];if(t&&t[0]===4&&t[1]===v){Z++;return 1}return 0}
function pb(n,o){let l=n(),t;while((t=Y[Z])&&t[0]===4&&o.includes(t[1])){Z++;let r=n();l={k:'b',o:t[1],l,r}}return l}
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
function pl(i){return pb(i>3?pS:()=>pl(i+1),LV[i])}
function pr(){let t=Y[Z++];if(!t)return{k:'m'};if(t[0]<2)return{k:'l',v:t[1]};if(t[0]===3){let w=t[1].toUpperCase();if(w==='TRUE'||w==='FALSE')return{k:'l',v:w==='TRUE'};if(eat('(')){let a=[];if(!eat(')')){a.push(pl(0));while(eat(','))a.push(pl(0))}eat(')');return{k:'f',n:w,a}}return{k:'m'}}if(t[0]===2){if(eat(':')){let u=Y[Z++];if(u&&u[0]===2)return{k:'g',c1:Math.min(t[1],u[1]),r1:Math.min(t[2],u[2]),c2:Math.max(t[1],u[1]),r2:Math.max(t[2],u[2])};return{k:'m'}}return{k:'r',c:t[1],r:t[2]}}if(t[0]===4&&t[1]==='('){let e=pl(0);eat(')');return e}return{k:'m'}}
const pS=()=>{if(eat('-'))return{k:'n',a:pS()};if(eat('+'))return pS();let n=pr();while(eat('%'))n={k:'p',a:n};return n};
function pf(s){let o=X(s);if(!o)return{k:'m'};Y=o;Z=0;return pl(0)}
let vs,fm,mm,cc;
function cv(c,r){let k=r*32+c,f=fm.get(k);if(f===undefined)return vs.get(k)??null;if(cc.has(k))return N;let m=mm.get(k);if(m!==undefined)return m;m=ev(f);mm.set(k,m);return m}
function fu(k){return cv(k%32,k/32|0)}
function un(x,s){let a=ev(x.a);if(O(a))return a;let y=Q(a);if(O(y))return y;return s<0?(y===0?0:-y):y/100}
const EV={l:n=>n.v,r:n=>cv(n.c,n.r),g:()=>I,m:()=>K,n:n=>un(n,-1),p:n=>un(n,1),b:eb,f:ef};
function ev(n){let f=EV[n.k];return f?f(n):K}
function eb(n){let l=ev(n.l);if(O(l))return l;let r=ev(n.r);if(O(r))return r;let o=n.o;if(o==='&')return R(l)+R(r);if(o[0]==='='||o[0]==='<'||o[0]==='>'){let d=T(l,r);return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}let a=Q(l);if(O(a))return a;let b=Q(r);if(O(b))return b;let x;if(o==='/'){if(b===0)return H;x=a/b}else if(o==='^'){if(a===0&&b===0)return M;if(a===0&&b<0)return H;x=Math.pow(a,b);if(isNaN(x))return M}else x={'+':a+b,'-':a-b,'*':a*b}[o];if(!isFinite(x))return M;return x===0?0:x}
function co(n){if(n.k==='r')return[cv(n.c,n.r)];let o=[];for(let r=n.r1;r<=n.r2;r++)for(let c=n.c1;c<=n.c2;c++)o.push(cv(c,r));return o}
function*gv(a){for(let n of a){if(n.k==='r'||n.k==='g'){for(let v of co(n))yield[v,1]}else yield[ev(n),0]}}
function rd(n){return n.k==='r'?[n.c,n.r,n.c,n.r]:[n.c1,n.r1,n.c2,n.r2]}
function lk(c,v,t){let w=typeof v,b=-1;for(let i=0;i<c.length;i++){let e=c[i];if(e===null||O(e)||typeof e!==w)continue;let d=T(e,v);if(t===0){if(d===0)return i;continue}if(t===1?d>0:d<0)break;b=i}return b}
function it(v){let x=ev(v);if(O(x))return x;let y=Q(x);return O(y)?y:tr(y)}
const EF={SUM:a=>ag(0,a),AVERAGE:a=>ag(1,a),MIN:a=>ag(2,a),MAX:a=>ag(3,a),COUNT:ct,IF:ei,VLOOKUP:vu,INDEX:ix,MATCH:mt,CONCAT:cn,LEFT:a=>sd(0,a),RIGHT:a=>sd(1,a),LEN:ln,DATE:dt,YEAR:a=>ym(0,a),MONTH:a=>ym(1,a),DAY:a=>ym(2,a)};
function ef(n){let f=EF[n.n];return f?f(n.a):K}
function ag(k,a){if(a.length<1)return I;let s=0,c=0,m=1/0,x=-1/0;for(let[v,r]of gv(a)){if(O(v))return v;let y=r?v:Q(v);if(!r&&O(y))return y;if(typeof y=='number'){s+=y;c++;if(y<m)m=y;if(y>x)x=y}}return k===0?(!isFinite(s)?M:s===0?0:s):k===1?c===0?H:!isFinite(s)?M:(s/=c)===0?0:s:k===2?(c===0?0:m):c===0?0:x}
function ct(a){if(a.length<1)return I;let n=0;for(let[v,r]of gv(a)){if(O(v))continue;if(typeof v=='number'||!r&&(typeof v=='boolean'||typeof v=='string'&&!O(Q(v))))n++}return n}
function ei(a){if(a.length<2||a.length>3)return I;let c=ev(a[0]);if(O(c))return c;let b=S(c);if(O(b))return b;if(b)return ev(a[1]);if(a.length===3)return ev(a[2]);return false}
function vu(a){if(a.length<3||a.length>4)return I;let v=ev(a[0]);if(O(v))return v;if(v===null)return L;let t=a[1];if(t.k!=='r'&&t.k!=='g')return I;let[c1,r1,c2,r2]=rd(t),c=it(a[2]);if(O(c))return c;let p=true;if(a.length===4){let q=ev(a[3]);if(O(q))return q;let b=S(q);if(O(b))return b;p=b}if(c<1)return I;if(c>c2-c1+1)return J;let f=[];for(let r=r1;r<=r2;r++)f.push(cv(c1,r));let i=lk(f,v,p?1:0);return i<0?L:cv(c1+c-1,r1+i)}
function ix(a){if(a.length<2||a.length>3)return I;let g=a[0];if(g.k!=='r'&&g.k!=='g')return I;let[c1,r1,c2,r2]=rd(g),w=r2-r1+1,h=c2-c1+1,r,c;if(a.length===2){let x=it(a[1]);if(O(x))return x;if(w===1&&h>1){r=1;c=x}else{r=x;c=1}}else{r=it(a[1]);if(O(r))return r;c=it(a[2]);if(O(c))return c}if(r<1||c<1)return I;if(r>w||c>h)return J;return cv(c1+c-1,r1+r-1)}
function mt(a){if(a.length<2||a.length>3)return I;let v=ev(a[0]);if(O(v))return v;if(v===null)return L;let g=a[1];if(g.k!=='r'&&g.k!=='g')return I;let t=1;if(a.length===3){let x=it(a[2]);if(O(x))return x;t=Math.sign(x)}let[c1,r1,c2,r2]=rd(g);if(r2-r1+1>1&&c2-c1+1>1)return L;let i=lk(co(g),v,t);return i<0?L:i+1}
function cn(a){if(a.length<1)return I;let s='';for(let[v]of gv(a)){if(O(v))return v;s+=R(v)}return s}
function sd(d,a){if(a.length<1||a.length>2)return I;let t=ev(a[0]);if(O(t))return t;let s=R(t),n=1;if(a.length===2){let x=it(a[1]);if(O(x))return x;n=x}if(n<0)return I;return d===0?s.slice(0,n):n>=s.length?s:s.slice(s.length-n)}
function ln(a){if(a.length!==1)return I;let t=ev(a[0]);if(O(t))return t;return R(t).length}
function dt(a){if(a.length!==3)return I;let z=[];for(let i=0;i<3;i++){let v=ev(a[i]);if(O(v))return v;z.push(v)}for(let i=0;i<3;i++){z[i]=Q(z[i]);if(O(z[i]))return z[i];z[i]=tr(z[i])}let[y,m,d]=z;if(y<1900||y>9999)return M;let s=U(y,m,d)+25569;if(s<61||s>2958465)return M;return s}
function ym(p,a){if(a.length!==1)return I;let v=ev(a[0]);if(O(v))return v;let s=Q(v);if(O(s))return s;s=fl(s);if(s<61||s>2958465)return M;return V(s-25569)[p]}
function cr(n,o){switch(n.k){case'r':o.push(n.r*32+n.c);break;case'g':for(let r=n.r1;r<=n.r2;r++)for(let c=n.c1;c<=n.c2;c++)o.push(r*32+c);break;case'b':cr(n.l,o);cr(n.r,o);break;case'n':case'p':cr(n.a,o);break;case'f':for(let a of n.a)cr(a,o);break}}
function fc(){let F=[...fm.keys()],mp=new Map(F.map((k,i)=>[k,i])),n=F.length,aj=F.map(k=>{let r=[];cr(fm.get(k),r);return r.filter(x=>mp.has(x)).map(x=>mp.get(x))}),idx=new Int32Array(n).fill(-1),low=new Int32Array(n),ons=new Uint8Array(n),stk=[],cir=new Set(),cnt=0;for(let s=0;s<n;s++){if(idx[s]!==-1)continue;let wk=[[s,0]];idx[s]=low[s]=cnt++;stk.push(s);ons[s]=1;while(wk.length){let fr=wk[wk.length-1],v=fr[0];if(fr[1]<aj[v].length){let u=aj[v][fr[1]++];if(idx[u]===-1){idx[u]=low[u]=cnt++;stk.push(u);ons[u]=1;wk.push([u,0])}else if(ons[u])low[v]=Math.min(low[v],idx[u])}else{wk.pop();if(wk.length){let p=wk[wk.length-1][0];low[p]=Math.min(low[p],low[v])}if(low[v]===idx[v]){let g=[],q;do{q=stk.pop();ons[q]=0;g.push(q)}while(q!==v);if(g.length>1||aj[v].includes(v))for(let x of g)cir.add(F[x])}}}}return cir}
function fv(v){return v===null?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v.e}
function rw(t){vs=new Map();fm=new Map();mm=new Map();let o=[];for(let l of t.split('\n')){let b=l.indexOf('\t');if(b<0)continue;let r=l.slice(0,b),c=l.slice(b+1),d=r.charCodeAt(0)-65,e=+r.slice(1),k=e*32+d;if(c[0]==='='){fm.set(k,pf(c.slice(1)));o.push([r,k])}else vs.set(k,c[0]==="'"?c.slice(1):c==='TRUE'?true:c==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c)}cc=fc();let s='';for(let[r,k]of o)s+=r+'\t'+fv(fu(k))+'\n';return s}
for(let i of B(F).sort()){let p=F+'/'+i+'/workbook.txt',q=G+'/'+i;A(q,{recursive:true});D(q+'/values.txt',rw(C(p,'utf8')))}
