import fs from 'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR||'',O=P.MAKEFUN_OUTPUT_DIR||'';
const X=c=>({e:c});
const eV=X('#VALUE!'),eD=X('#DIV/0!'),eU=X('#NUM!'),eR=X('#REF!'),eN=X('#N/A'),eC=X('#CIRC!'),eM=X('#NAME?');
const E=v=>v!==null&&typeof v==='object';
const N=v=>typeof v==='number',S=v=>typeof v==='string',Q=v=>typeof v==='boolean';
const J=Math.floor;
const NUMRE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function TN(v){if(N(v))return v;if(Q(v))return v?1:0;if(v===null)return 0;const m=NUMRE.exec(v);if(!m)throw eV;return+m[1]*(m[2]?.01:1);}
function TT(v){if(S(v))return v;if(v===null)return '';if(Q(v))return v?'TRUE':'FALSE';return''+Number(v.toPrecision(15));}
function TB(v){if(Q(v))return v;if(N(v))return v!==0;if(v===null)return false;const l=v.toLowerCase();if(l==='true')return true;if(l==='false')return false;throw eV;}
function TI(v){return Math.trunc(TN(v));}
function DC(y,m,d){if(m<=2)y--;const e=J(y/400),o=y-e*400;return e*146097+o*365+J(o/4)-J(o/100)+J((153*(m+(m>2?-3:9))+2)/5)+d-1-719468;}
const EP=DC(1899,12,30);
function CD(z){z+=719468;const e=J(z/146097),o=z-e*146097;const y=J((o-J(o/1460)+J(o/36524)-J(o/146096))/365);const d=o-(365*y+J(y/4)-J(y/100));const p=J((5*d+2)/153);const m=p+(p<10?3:-9);return[y+e*400+(m<=2?1:0),m,d-J((153*p+2)/5)+1];}
function CV2(a,b){if(N(a))return a-b;if(S(a))return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return(a?1:0)-(b?1:0);}
function BL(v,t){return v===null?(t===null?null:N(t)?0:S(t)?'':false):v;}
function LK(v,L,t){let f=-1;for(let i=0;i<L.length;i++){const c=L[i];if(c===null||E(c)||typeof c!==typeof v)continue;const d=CV2(c,v);if(!t){if(!d)return i;}else{if(t===1?d>0:d<0)break;f=i;}}return f;}
function T2(t){if(t[0]!=='r'&&t[0]!=='g')return 0;const r=t[0]==='r';return[r?1:t[2]-t[1]+1,r?1:t[4]-t[3]+1,r?t[2]:t[3],t[1]];}
const TR=/\d+(?:\.\d+)?|"(?:[^"]|"")*"|\$?[A-Za-z]\$?\d+|[A-Za-z]+|<=|>=|<>|[=<>+\-*/^%&(),:]/g;
const OPS=['=<> <= >=','&','+-','*/','^'];
function PA(s,EG){const t=s.match(TR);let p=0;const n=()=>t[p++];const O=v=>t[p]===v;function LV(i){const g=()=>i<5?LV(i+1):G();let l=g();while(i<5&&OPS[i].includes(t[p])){const v=n();l=['b',v,l,g()];}return l;}function G(){let x;const s=O('-')?'-':O('+')?'+':0;if(s){n();x=['u',s,G()];}else x=Q();while(O('%')){n();x=['%',x];}return x;}function Q(){const w=n();if(/^\d/.test(w))return['l',+w];if(w[0]==='"')return['l',w.slice(1,-1).replace(/""/g,'"')];if(/[\$A-Za-z]/.test(w[0])){if(/^\$?[A-Za-z]\$?\d+$/.test(w)){const q=w.replace(/\$/g,'');const c=q.charCodeAt(0)-65,r=+q.slice(1);EG.add(r*26+c);if(t[p]===':'){n();const u=n().replace(/\$/g,'');const c2=u.charCodeAt(0)-65,r2=+u.slice(1);for(let rr=Math.min(r,r2);rr<=Math.max(r,r2);rr++)for(let cc=Math.min(c,c2);cc<=Math.max(c,c2);cc++)EG.add(rr*26+cc);return['g',Math.min(c,c2),Math.max(c,c2),Math.min(r,r2),Math.max(r,r2)];}return['r',c,r];}const W=w.toUpperCase();if(W==='TRUE'||W==='FALSE')return['l',W==='TRUE'];if(t[p]==='('){n();const a=[];if(t[p]!==')'){a.push(LV(0));while(t[p]===','){n();a.push(LV(0));}}n();return['f',W,a];}return['m',W];}const e=LV(0);n();return e;}return LV(0);}
function WB(text){const C=[],F=[],A=[],K=[];for(const m of text.matchAll(/^([A-Z])(\d+)\t(.*)$/gm)){const c=m[1].charCodeAt(0)-65,r=+m[2],k=r*26+c,s=m[3],f=m[1]+m[2];if(s[0]==='='){const eg=new Set();C[k]=['f',PA(s.slice(1),eg)];F.push([k,f]);K.push(k);A[k]=[...eg];}else C[k]=['v',s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s)];}
const Y=[];
for(const v of K){const S=[],st=[...A[v]];while(st.length){const w=st.pop();if(w===v){Y[v]=1;break;}if(S.includes(w))continue;S.push(w);const nb=A[w];if(nb)for(const u of nb)st.push(u);}}
function CV(k){const cl=C[k];if(!cl)return null;if(cl[0]==='v')return cl[1];if(cl[2]!==undefined)return cl[2];if(Y[k])return cl[2]=eC;try{return cl[2]=EV(cl[1]);}catch(e){return cl[2]=e;}}
function SV(k){const v=CV(k);if(E(v))throw v;return v;}
function FC(a){if(a[0]==='r')return[CV(a[2]*26+a[1])];const o=[];for(let r=a[3];r<=a[4];r++)for(let c=a[1];c<=a[2];c++)o.push(CV(r*26+c));return o;}
function IT(a,f){for(const u of a){if(u[0]==='r'||u[0]==='g'){for(const v of FC(u)){const r=f(v,1);if(r!==undefined)return r;}}else{let v;try{v=EV(u)}catch(e){v=e}const r=f(v,0);if(r!==undefined)return r;}}}
function EV(n){switch(n[0]){case'l':return n[1];case'm':throw eM;case'r':return SV(n[2]*26+n[1]);case'g':throw eV;case'u':case'%':{const v=EV(n[n[0]==='%'?1:2]);if(n[0]==='u'&&n[1]==='+')return v;const x=TN(v);return n[0]==='%'?x/100:-x||0;}case'b':{const o=n[1];if(o==='&')return TT(EV(n[2]))+TT(EV(n[3]));if('=<> <= >='.includes(o)){let a=EV(n[2]),b=EV(n[3]);a=BL(a,b);b=BL(b,a);let c;if(a===null)c=0;else{const ra=N(a)?0:S(a)?1:2,rb=N(b)?0:S(b)?1:2;c=ra!==rb?ra-rb:CV2(a,b);}return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0;}const x=TN(EV(n[2])),y=TN(EV(n[3]));let r;if(o==='+')r=x+y;else if(o==='-')r=x-y;else if(o==='*')r=x*y;else if(o==='/'){if(y===0)throw eD;r=x/y;}else{if(x===0){if(y===0)throw eU;if(y<0)throw eD;return 0;}r=x**y;if(r!==r)throw eU;}if(!isFinite(r))throw eU;return r||0;}case'f':return CF(n);}return null;}
function CF(n){const m=n[1],a=n[2];if(!a.length)throw eV;
if(m==='SUM'||m==='AVERAGE'||m==='MIN'||m==='MAX'){const V=[];const r=IT(a,(v,j)=>{if(E(v))return v;if(j){if(N(v))V.push(v);}else V.push(TN(v));});if(r!==undefined)throw r;let s=0;for(const v of V){s+=v;if(!isFinite(s))throw eU;}if(m==='SUM')return s||0;if(m==='AVERAGE'){if(!V.length)throw eD;return s/V.length;}return V.length?Math[m==='MIN'?'min':'max'](...V):0;}
if(m==='COUNT'){let c=0;IT(a,(v,j)=>{if(E(v))return;if(j){if(N(v))c++;}else if(N(v)||Q(v))c++;else if(S(v)&&NUMRE.test(v))c++;});return c;}
if(m==='IF'){if(a.length<2||a.length>3)throw eV;const b=TB(EV(a[0]));return b?EV(a[1]):a.length===3?EV(a[2]):false;}
if(m==='VLOOKUP'){if(a.length<3||a.length>4)throw eV;const v=EV(a[0]);if(v===null)throw eN;const q=T2(a[1]);if(!q)throw eV;const col=TI(EV(a[2]));let ap=true;if(a.length===4)ap=TB(EV(a[3]));const[w,h,r0,c0]=q;if(col<1)throw eV;if(col>w)throw eR;const p=LK(v,FC(['g',c0,c0,r0,r0+h-1]),ap?1:0);if(p<0)throw eN;return SV((r0+p)*26+c0+col-1);}
if(m==='INDEX'){if(a.length<2||a.length>3)throw eV;const q=T2(a[0]);if(!q)throw eV;let r,c;if(a.length===2){const k=TI(EV(a[1]));const[w,h]=q;if(h===1&&w>1){r=1;c=k;}else{r=k;c=1;}}else{r=TI(EV(a[1]));c=TI(EV(a[2]));}const[w,h,r0,c0]=q;if(r<1||c<1)throw eV;if(r>h||c>w)throw eR;return SV((r0+r-1)*26+c0+c-1);}
if(m==='MATCH'){if(a.length<2||a.length>3)throw eV;const v=EV(a[0]);if(v===null)throw eN;const q=T2(a[1]);if(!q)throw eV;let ty=1;if(a.length===3){const x=TI(EV(a[2]));ty=x>0?1:x<0?-1:0;}const[w,h]=q;if(h>1&&w>1)throw eN;const p=LK(v,FC(a[1]),ty);if(p<0)throw eN;return p+1;}
if(m==='CONCAT'){let s='';const r=IT(a,v=>{if(E(v))return v;s+=TT(v);});if(r!==undefined)throw r;return s;}
if(m==='LEFT'||m==='RIGHT'){if(!a.length||a.length>2)throw eV;const t=EV(a[0]);let q=1;if(a.length===2)q=TI(EV(a[1]));if(q<0)throw eV;const s=TT(t);return m==='LEFT'?s.slice(0,q):q?s.slice(-q):'';}
if(m==='LEN'){if(a.length!==1)throw eV;return TT(EV(a[0])).length;}
if(m==='DATE'){if(a.length!==3)throw eV;const y=TI(EV(a[0])),mo=TI(EV(a[1])),d=TI(EV(a[2]));if(y<1900||y>9999)throw eU;const s=DC(y,mo,d)-EP;if(s<61||s>2958465)throw eU;return s;}
if(m==='YEAR'||m==='MONTH'||m==='DAY'){if(a.length!==1)throw eV;const x=TN(EV(a[0]));const s=J(x);if(s<61||s>2958465)throw eU;const d=CD(s+EP);return m==='YEAR'?d[0]:m==='MONTH'?d[1]:d[2];}
throw eM;}
let o='';for(const[k,f]of F){const v=CV(k);o+=f+'\t'+(E(v)?v.e:v===null?'0':N(v)?''+(v||0):S(v)?JSON.stringify(v):v?'TRUE':'FALSE')+'\n';}return o;}
for(const id of fs.readdirSync(I)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',WB(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
