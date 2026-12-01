import*as fs from'node:fs';
const E=process.env,IN=E.MAKEFUN_INPUT_DIR??'/input',OUT=E.MAKEFUN_OUTPUT_DIR??'/output',F=Math.floor;
const[DV,VA,RF,NM,NA,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(x=>({x}));
const isE=v=>!!v?.x;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(s){const t=[];let m,i=0;
while((m=TOK.exec(s)))for(let g=1;g<6;g++)if(m[g]!=null)t.push([g,m[g]]);
const op=v=>t[i]?.[1]===v,cl=x=>[x.charCodeAt(0)-64,+x.slice(1)],so=(a,b)=>a<b?[a,b]:[b,a];
function pr(){const e=t[i++];
if(e[0]<3)return[0,e[0]===1?+e[1]:e[1].slice(1,-1).replaceAll('""','"')];
if(e[0]===3){const[p,q]=e[1].replaceAll('$','').split(':').map(cl);if(!q)return[1,p[0],p[1]];const A=so(p[0],q[0]),B=so(p[1],q[1]);return[2,A[0],B[0],A[1],B[1]]}
if(e[0]===4){const w=e[1].toUpperCase();if(op('(')){i++;const a=[];while(!op(')')){a.push(cm());if(op(','))i++}i++;return[4,w,a]}return w==='TRUE'||w==='FALSE'?[0,w==='TRUE']:[3]}
const v=cm();i++;return v}
function pc(){let a=op('-')||op('+')?[5,t[i++][1],pc()]:pr();while(op('%'))a=[6,a],i++;return a}
const bn=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][1]))a=[7,t[i++][1],a,n()];return a};
const cm=bn(bn(bn(bn(bn(pc,'^'),'*/'),'+-'),'&'),'=<><=>=');
return cm()}
const du=(y,m,d)=>Date.UTC(y,m-1,d)/864e5;
function run(tx){const C=new Map(),fm=[];
for(const L of tx.split('\n'))if(L){const[rf,s]=L.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1);
if(s[0]==='='){const x={c,r,f:1,a:parse(s.slice(1)),q:rf};C.set(r*32+c,x);fm.push(x)}
else C.set(r*32+c,{c,r,v:s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s})}
for(const x of fm){const o=new Set(),wk=n=>{if(n[0]===1){const g=C.get(n[2]*32+n[1]);g?.f&&o.add(g)}else if(n[0]===2){for(const g of fm)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}else if(n[0]===7){wk(n[2]);wk(n[3])}else if(n[0]===5||n[0]===6)wk(n[7-n[0]]);else if(n[0]===4)for(const a of n[2])wk(a)};wk(x.a);x.d=[...o]}
const cr=new Set(),rh=(x,g,sn)=>g===x||!sn.has(g)&&(sn.add(g),g.d.some(h=>rh(x,h,sn)));
for(const x of fm)x.d.some(g=>rh(x,g,new Set()))&&cr.add(x);
const val=(c,r)=>{const x=C.get(r*32+c);if(!x||!x.f)return x?x.v:null;if(cr.has(x))return CI;if(!('v'in x))try{x.v=ev(x.a)??0}catch(e){if(!isE(e))throw e;x.v=e}return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(isE(v))throw v;if(v===null)return 0;if(typeof v!=='string')return+v;const m=NT.exec(v);if(!m)throw VA;return m[2]?+m[1]/100:+m[1]};
const tt=v=>{if(isE(v))throw v;if(v===null)return'';return typeof v==='string'?v:typeof v==='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+''};
const tb=v=>{if(isE(v))throw v;if(v===null)return false;if(typeof v!=='string')return!!v;const u=v.toUpperCase();if(u==='TRUE')return true;if(u==='FALSE')return false;throw VA};
const fin=x=>{if(!isFinite(x))throw NU;return x},ia=n=>Math.trunc(tn(ev(n)));
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2,fl=(a,b)=>a===null?[0,'',false][rk(b)]:a;
const od=(a,b)=>{a=fl(a,b);b=fl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return Math.sign(+a-+b)};
const rc=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
const gd=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o};
const wa=(a,fc,fv)=>{for(const g of a){const q=rc(g);if(q)for(const v of gd(q))fc(v);else fv(g)}};
const nm=a=>{const o=[];wa(a,v=>{if(isE(v))throw v;typeof v==='number'&&o.push(v)},g=>o.push(tn(ev(g))));return o};
const lk=(v,l,t)=>{let f=-1;const rv=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rv)continue;const o=od(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const ag=(a,f)=>{const x=nm(a);return f(x,x.reduce((s,y)=>s+y,0))};
const hq=a=>{const v=ev(a[0]);if(isE(v))throw v;if(v===null)throw NA;const q=rc(a[1]);if(!q)throw VA;return[v,q]};
const sd=(a,l)=>{const t=tt(ev(a[0])),n=a.length===2?ia(a[1]):1;if(n<0)throw VA;return l?t.slice(0,n):n?t.slice(-n):''};
const pt=(a,k)=>{const s=F(tn(ev(a[0])));if(s<61||s>2958465)throw NU;const t=new Date((s-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const FN={
SUM:a=>ag(a,(x,s)=>fin(s)),AVERAGE:a=>ag(a,(x,s)=>x.length?fin(s/x.length):DV),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;wa(a,v=>{typeof v==='number'&&n++},g=>{let v;try{v=ev(g)}catch(e){v=e}(typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&NT.test(v))&&n++});return n},
IF:[2,3,a=>tb(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false],
VLOOKUP:[3,4,a=>{const[v,q]=hq(a),c=ia(a[2]),p=a.length===4?tb(ev(a[3])):true;if(c<1)throw VA;if(c>q[3]-q[1]+1)throw RF;const k=lk(v,gd([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)throw NA;return val(q[1]+c-1,q[2]+k)}],
INDEX:[2,3,a=>{const q=rc(a[0]);if(!q)throw VA;let r=ia(a[1]),c=1;if(a.length===3)c=ia(a[2]);else if(q[2]===q[4]&&q[3]>q[1])c=r,r=1;if(r<1||c<1)throw VA;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)throw RF;return val(q[1]+c-1,q[2]+r-1)}],
MATCH:[2,3,a=>{const[v,q]=hq(a),t=a.length===3?Math.sign(ia(a[2])):1;if(q[2]!==q[4]&&q[1]!==q[3])throw NA;const k=lk(v,gd(q),t);if(k<0)throw NA;return k+1}],
CONCAT:a=>{let s='';wa(a,v=>s+=tt(v),g=>s+=tt(ev(g)));return s},
LEFT:[1,2,a=>sd(a,1)],RIGHT:[1,2,a=>sd(a,0)],LEN:[1,1,a=>tt(ev(a[0])).length],
DATE:[3,3,a=>{const p=a.map(ia);if(p[0]<1900||p[0]>9999)throw NU;const mo=p[0]*12+p[1]-1,yy=F(mo/12),s=du(yy,mo-yy*12+1,1)+p[2]+25568;if(s<61||s>2958465)throw NU;return s}],
YEAR:[1,1,a=>pt(a,0)],MONTH:[1,1,a=>pt(a,1)],DAY:[1,1,a=>pt(a,2)]};
function ev(n){const t=n[0];
if(t<2)return t?val(n[1],n[2]):n[1];
if(t<4)throw t===2?VA:NM;
if(t===4){const a=n[2],f=FN[n[1]];if(!f)throw NM;return typeof f==='function'?f(a):a.length>=f[0]&&a.length<=f[1]?f[2](a):VA}
if(t<7)return t===5&&n[1]==='+'?ev(n[2]):t===5?-tn(ev(n[2]))||0:tn(ev(n[1]))/100;
const a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o==='&')return tt(a)+tt(b);
if('+-*/^'.includes(o)){const x=tn(a),y=tn(b);
if(o==='/')return y?fin(x/y):DV;
if(o==='^')return!x?!y?NU:y<0?DV:0:fin(Math.pow(x,y));
return fin(o==='+'?x+y:o==='-'?x-y:x*y)}
if(isE(a)||isE(b))throw isE(a)?a:b;const d=od(a,b);
return{'=':!d,'<>':!!d,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
const fx=v=>isE(v)?v.x:v===true?'TRUE':v===false?'FALSE':typeof v==='string'?JSON.stringify(v):v+'';
return fm.map(x=>x.q+'\t'+fx(val(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(IN)){const o=OUT+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',run(fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8')))}
