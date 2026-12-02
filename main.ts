import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:E,MAKEFUN_OUTPUT_DIR:F}=process.env;
const[H,I,J,K,L,M,N]='DIV/0! VALUE! REF! NAME? N/A NUM! CIRC!'.split(' ').map(e=>({e:'#'+e}));
const O=v=>v&&typeof v=='object';
function Q(v){if(typeof v!='string')return O(v)?v:+v;let s=v.trim(),p=s.at(-1)=='%';if(p)s=s.slice(0,-1);let n=+s;return s==''|isNaN(n)?I:n/(p?100:1)}
function R(v){if(typeof v=='number')return+v.toPrecision(15)+'';if(typeof v=='string'|O(v))return v;return v==null?'':v?'TRUE':'FALSE'}
function S(v){if(typeof v!='string')return O(v)?v:!!v;let s=v.toLowerCase();return{true:true,false:false}[s]??I}
const G=(x,y)=>x??(typeof y=='number'?0:typeof y=='string'?'':false);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function T(a,b){a=G(a,b);b=G(b,a);let c=rk(a),d=rk(b);if(c!=d)return Math.sign(c-d);if(c==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)}
const W=/\s+|(\d+\.?\d*)|("[^"]*")|(\$?[A-Za-z]\$?\d+)|([A-Za-z]+)|(<=|>=|<>|[=<>+*/^%&,():-])/g;
let Y=[],Z=0;
const LV=['<=<>=','&','+-','*/','^'];
function e(v){return Y[Z]?.[0]==4&&Y[Z][1]==v?++Z:0}
function b(i){let f=i>3?u:b,l=f(i+1),t;while((t=Y[Z])&&t[0]==4&&LV[i].includes(t[1])){Z++;l=[4,t[1],l,f(i+1)]}return l}
function u(){let n=e('-')?[5,u()]:e('+')?u():p();while(e('%'))n=[6,n];return n}
function p(){let t=Y[Z++];if(!t)return[7];if(t[0]<2)return[0,t[1]];if(t[0]==3){let w=t[1].toUpperCase(),B=w=='TRUE';if(B|w=='FALSE')return[0,B];if(e('(')){let a=[];while(!e(')')){a.push(b(0));e(',')}return[3,w,a]}return[7]}if(t[0]==2){if(e(':')){let q=Y[Z++];if(q&&q[0]==2)return[2,...[t[1],q[1]].sort((x,y)=>x-y),...[t[2],q[2]].sort((x,y)=>x-y)];return[7]}return[1,t[1],t[2]]}if(t[0]==4&t[1]=='('){let n=b(0);e(')');return n}return[7]}
function pf(s){let o=[];for(let m of s.matchAll(W)){let k=m.findIndex((x,i)=>i&&x);if(k==3){let g=m[3].replaceAll('$','').toUpperCase();o.push([2,g.charCodeAt()-65,+g.slice(1)])}else if(k>0)o.push([k-1,k==1?+m[1]:k==2?m[2].slice(1,-1):m[k]])}Y=o;Z=0;return b(0)}
let vs,fm,mm,cc;
function cv(c,r){let k=r*32+c,f=fm.get(k);if(f==undefined)return vs.get(k)??null;if(cc.has(k))return N;let m=mm.get(k);if(m==undefined){mm.set(k,N);mm.set(k,m=ev(f))}return m}
function un(n){let y=Q(ev(n[1]));return O(y)?y:n[0]==5?-y:y/100}
const EV=[n=>n[1],n=>cv(n[1],n[2]),()=>I,ef,eb,un,un,()=>K];
function ev(n){return EV[n[0]](n)}
function eb(n){let l=ev(n[2]),r=ev(n[3]);if(O(l)|O(r))return O(l)?l:r;let o=n[1];if(o=='&')return R(l)+R(r);if('=<>'.includes(o[0])){let d=T(l,r);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}let a=Q(l),b=Q(r);if(O(a)|O(b))return O(a)?a:b;let x;x=o=='/'?(b==0?H:a/b):o=='^'?(!a&!b?M:!a&b<0?H:(isNaN(a**b)?M:a**b)):o=='+'?a+b:o=='-'?a-b:a*b;if(O(x))return x;if(!isFinite(x))return M;return x||0}
function rd(n){return n[0]==1?[n[1],n[2],n[1],n[2]]:[n[1],n[3],n[2],n[4]]}
function co(n){let[c1,r1,c2,r2]=rd(n),o=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(cv(c,r));return o}
function*gv(a){for(let n of a){if(n[0]>0&n[0]<3){for(let v of co(n))yield[v,1];continue}yield[ev(n),0]}}
function lk(c,v,t){let w=typeof v,b=-1;for(let i=0;i<c.length;i++){let e=c[i];if(e==null|O(e)|typeof e!=w)continue;let d=T(e,v);if(!t&!d)return i;if(t&(t>0?d>0:d<0))break;if(t)b=i}return b}
function it(v){let y=Q(ev(v));return O(y)?y:y|0}
const EF={SUM:[ag,0],AVERAGE:[ag,1],MIN:[ag,2],MAX:[ag,3],COUNT:ct,IF:ei,VLOOKUP:vu,INDEX:ix,MATCH:mt,CONCAT:cn,LEFT:[sd,0],RIGHT:[sd,1],LEN:ln,DATE:dt,YEAR:[ym,0],MONTH:[ym,1],DAY:[ym,2]};
function ef(n){let f=EF[n[1]];return f?(f[0]||f)(f[1],n[2]):K}
function ag(k,a){if(!a.length)return I;let s=0,c=0,m=1/0,x=-m;for(let[v,r]of gv(a)){if(O(v))return v;let y=r?v:Q(v);if(!r&O(y))return y;if(typeof y=='number')s+=y,c++,m=m<y?m:y,x=x>y?x:y}return k>1?c?k==2?m:x:0:k==0?s:c?s/=c:H}
function ct(d,a){if(!a.length)return I;let n=0;for(let[v,r]of gv(a)){if(O(v))continue;if(typeof v=='number'|!r&(typeof v=='boolean'|typeof v=='string'&!O(Q(v))))n++}return n}
function ei(d,a){if(a.length<2|a.length>3)return I;let b=S(ev(a[0]));return O(b)?b:b?ev(a[1]):a.length>2?ev(a[2]):false}
function vu(d,a){if(a.length<3|a.length>4)return I;let v=ev(a[0]);if(v==null)return L;if(O(v))return v;let t=a[1];if(t[0]<1|t[0]>2)return I;let[c1,r1,c2,r2]=rd(t),c=it(a[2]);if(O(c))return c;let p=a.length>3?S(ev(a[3])):true;if(O(p))return p;if(c<1)return I;if(c>c2-c1+1)return J;let i=lk(co([2,c1,c1,r1,r2]),v,+p);return i<0?L:cv(c1+c-1,r1+i)}
function ix(d,a){if(a.length<2|a.length>3)return I;let g=a[0];if(g[0]<1|g[0]>2)return I;let[c1,r1,c2,r2]=rd(g),w=r2-r1+1,h=c2-c1+1,x=it(a[1]),r=x,c=a.length==2?1:it(a[2]);if(O(x))return x;if(O(c))return c;if(a.length==2&w==1&h>1)r=1,c=x;if(r<1|c<1)return I;if(r>w|c>h)return J;return cv(c1+c-1,r1+r-1)}
function mt(d,a){if(a.length<2|a.length>3)return I;let v=ev(a[0]);if(v==null)return L;if(O(v))return v;let g=a[1];if(g[0]<1|g[0]>2)return I;let t=a.length>2?it(a[2]):1;if(O(t))return t;t=Math.sign(t);if(g[0]==2&g[4]>g[3]&g[2]>g[1])return L;let i=lk(co(g),v,t);return i<0?L:i+1}
function cn(d,a){if(!a.length)return I;let s='';for(let[v]of gv(a)){if(O(v))return v;s+=R(v)}return s}
function sd(d,a){if(a.length<1|a.length>2)return I;let t=ev(a[0]);if(O(t))return t;let s=R(t),n=a.length==2?it(a[1]):1;if(O(n))return n;if(n<0)return I;return d?s.slice(-n||s.length):s.slice(0,n)}
function ln(d,a){if(a.length!=1)return I;let t=ev(a[0]);return O(t)?t:R(t).length}
function dt(d,a){if(a.length!=3)return I;let z=[];for(let v of a){v=Q(ev(v));if(O(v))return v;z.push(v|0)}let[y,m,dd]=z;let s=Date.UTC(y,m-1,dd)/864e5+25569;return s<61|s>2958465?M:s}
function ym(p,a){if(a.length!=1)return I;let s=Q(ev(a[0]));if(O(s))return s;if((s=s|0)<61|s>2958465)return M;let d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][p]}
function sc(n,c,r){let k=n[0];return k==2?c>=n[1]&c<=n[2]&r>=n[3]&r<=n[4]:(k==4?[n[2],n[3]]:k==3?n[2]:k>4&k<7?[n[1]]:[]).some(a=>sc(a,c,r))}
function fv(v){return v==null?'0':typeof v=='number'?''+v:typeof v=='string'?'"'+v+'"':O(v)?v.e:R(v)}
function rw(t){vs=new Map(),fm=new Map(),mm=new Map(),cc=new Set();let o=[];for(let l of t.split('\n')){let[r,c='']=l.split('\t');let k=r.slice(1)*32+r.charCodeAt()-65;if(c[0]=='='){let F=pf(c.slice(1));fm.set(k,F);if(sc(F,k&31,k>>5))cc.add(k);o.push([r,k])}else vs.set(k,c[0]=="'"?c.slice(1):{TRUE:true,FALSE:false}[c]??(!!c.trim()&isFinite(c)?+c:c))}return o.map(([r,k])=>r+'\t'+fv(cv(k&31,k>>5))+'\n').join('')}
for(let i of fs.readdirSync(E)){fs.mkdirSync(F+'/'+i,{recursive:true});fs.writeFileSync(F+'/'+i+'/values.txt',rw(fs.readFileSync(E+'/'+i+'/workbook.txt','utf8')))}
