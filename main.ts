import*as fs from'fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',U=Math.trunc,K='ABCDEFGHIJKLMNOPQRSTUVWXYZ',B=-2209161600000,RX=/^ *([+-]?\d*\.?\d+([eE][+-]?\d+)?)(%?) *$/;
const V={e:'#VALUE!'},N={e:'#NAME?'},D={e:'#DIV/0!'},Z={e:'#NUM!'},R={e:'#REF!'},X={e:'#N/A'},C={e:'#CIRC!'};
const j=v=>v&&typeof v=='object';
let S,P,L,A;
function tN(v){if(v===null)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;let m=RX.exec(v);if(!m)throw V;let x=+m[1];return m[3]?x/100:x;}
function tT(v){return v===null?'':typeof v=='string'?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));}
function tB(v){if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===null)return false;if(/^true$/i.test(v))return true;if(/^false$/i.test(v))return false;throw V;}
function cp(a,b){if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;let x=typeof a=='number'?1:typeof a=='string'?2:3,y=typeof b=='number'?1:typeof b=='string'?2:3;if(x!=y)return x<y?-1:1;if(x==1)return a<b?-1:a>b?1:0;if(x==3)return a==b?0:a?1:-1;return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;}
function sk(){while(S[P]==' ')P++;}
function wd(){let m=/^(\$?)([A-Za-z]+)(\$?)(\d*)/.exec(S.slice(P));if(!m)return null;P+=m[0].length;return m;}
function pr(){sk();let c=S[P];if(c=='('){P++;let e=ex(1);sk();if(S[P]==')')P++;return e;}if(c=='"'){let m=/^"((?:""|[^"])*)"/.exec(S.slice(P));P+=m[0].length;return m[1].replace(/""/g,'"');}if(c>='0'&&c<='9'||c=='.'){let m=/^\d*\.?\d+/.exec(S.slice(P));if(!m)return['e'];P+=m[0].length;return parseFloat(m[0]);}let w=wd();if(!w)return['e'];let s=w[2].toUpperCase(),d=w[4];if(!d&&!w[1]&&!w[3]&&(s=='TRUE'||s=='FALSE'))return s=='TRUE';if(s.length==1&&d){let r=s+(+d);sk();if(S[P]==':'){P++;sk();let q=wd();if(q&&q[2].length==1&&q[4])return['g',r,q[2].toUpperCase()+(+q[4])];}return['r',r];}sk();if(S[P]=='('){P++;let a=[];sk();if(S[P]!=')')for(;;){a.push(ex(1));sk();if(S[P]!=',')break;P++;}sk();if(S[P]==')')P++;return['c',s,a];}return['e'];}
function ex(m){let l=sg();for(;;){sk();let o=S.substr(P,2);if(o!='<>'&&o!='<='&&o!='>=')o=S[P];let q=o&&o.length==2?1:o=='^'?5:o=='*'||o=='/'?4:o=='+'||o=='-'?3:o=='&'?2:o=='='||o=='<'||o=='>'?1:0;if(!q||q<m)break;P+=o.length;let r=ex(q+1);l=['o',o,l,r];}return l;}
function sg(){sk();let c=S[P];if(c=='-'){P++;return['u','-',sg()];}if(c=='+'){P++;return sg();}let v=pr();for(;;){sk();if(S[P]!='%')break;P++;v=['u','%',v];}return v;}
function cv(r){let c=L[r];if(!c)return null;if(c.k!='f')return c.v;if('w' in c){if(j(c.w))throw c.w;return c.w;}if(c.y)throw C;try{return c.w=ev(c.a);}catch(e){c.w=e;throw e;}}
function gv(r){try{return cv(r);}catch(e){return e;}}
function ev(n){if(!Array.isArray(n))return n;let k=n[0];if(k=='r')return cv(n[1]);if(k=='g')throw V;if(k=='e')throw N;if(k=='u')return un(n[1],n[2]);if(k=='o')return bi(n[1],n[2],n[3]);return fn(n[1],n[2]);}
function un(o,x){let v=ev(x);return o=='%'?tN(v)/100:o=='-'?-tN(v):v;}
function bi(o,l,r){let a=ev(l),b=ev(r);if(o=='&')return tT(a)+tT(b);if('=<>'.includes(o[0])){let c=cp(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;}let x=tN(a),y=tN(b),z;if(o=='^'){if(x==0){if(y==0)throw Z;if(y<0)throw D;}z=x**y;}else{if(o=='/')if(!y)throw D;z={'+':x+y,'-':x-y,'*':x*y,'/':x/y}[o];}if(!isFinite(z))throw Z;return z;}
function sp(r){return[r.charCodeAt()-65,+r.slice(1)];}
function rg(a,b){let[c1,r1]=sp(a),[c2,r2]=sp(b),o=[];for(let y=Math.min(r1,r2);y<=Math.max(r1,r2);y++)for(let x=Math.min(c1,c2);x<=Math.max(c1,c2);x++)o.push(K[x]+y);return o;}
function dm(n){if(n[0]=='r'){let a=sp(n[1]);return[1,1,a[0],a[1]];}let a=sp(n[1]),b=sp(n[2]);return[Math.abs(b[0]-a[0])+1,Math.abs(b[1]-a[1])+1,Math.min(a[0],b[0]),Math.min(a[1],b[1])];}
function cl(n){return n[0]=='r'?[n[1]]:rg(n[1],n[2]);}
function rf(n){return n&&typeof n=='object'&&'rg'.includes(n[0]);}
function wk(n,o){if(!Array.isArray(n))return;let k=n[0];if(k=='r'||k=='g'){for(let r of cl(n))o.push(r);return;}for(let x of k=='c'?n[2]:n.slice(1))wk(x,o);}
function cy(f){let s={},t=[...L[f].f];while(t.length){let x=t.pop();if(x==f)return true;if(s[x])continue;s[x]=1;let c=L[x];if(c&&c.k=='f')for(let y of c.f)t.push(y);}return false;}
function ac(b,a,c){return b.length<a||b.length>c;}
function nu(b,i){return U(tN(ev(b[i])));}
function ag(a,b){if(!b.length)throw V;let s=0,c=0,mn=1/0,mx=-1/0,d=v=>{s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v;};for(let g of b)for(let x of rf(g)?cl(g):[g]){let v=rf(g)?cv(x):tN(ev(x));if(typeof v=='number')d(v);}if(a=='SUM')return s;if(a=='AVERAGE'){if(!c)throw D;return s/c;}return a=='MIN'?(c?mn:0):(c?mx:0);}
function ct(b){if(!b.length)throw V;let c=0;for(let g of b){if(rf(g)){for(let r of cl(g))if(typeof gv(r)=='number')c++;}else{let v;try{v=ev(g);}catch(e){continue;}if(typeof v=='number'||typeof v=='boolean')c++;else if(typeof v=='string'&&RX.test(v))c++;}}return c;}
function lk(v,cs,t){let l=-1;for(let i=0;i<cs.length;i++){let c=cs[i];if(c==null||j(c))continue;if(typeof c!=typeof v)continue;let d=cp(v,c);if(d==0&&t==0)return i;if(t==1&&d<0||t==-1&&d>0)break;if(t!=0)l=i;}return l;}
function vl(b){if(ac(b,3,4))throw V;let v=ev(b[0]);if(v===null)throw X;if(!rf(b[1]))throw V;let c=nu(b,2),ap=true;if(b.length>3)ap=tB(ev(b[3]));if(c<1)throw V;let[w,h,x0,y0]=dm(b[1]);if(c>w)throw R;let f=Array.from({length:h},(_,y)=>gv(K[x0]+(y0+y)));let p=lk(v,f,ap?1:0);if(p<0)throw X;return cv(K[x0+c-1]+(y0+p));}
function ix(b){if(ac(b,2,3))throw V;if(!rf(b[0]))throw V;let[w,h,x0,y0]=dm(b[0]),r,c,x=nu(b,1);if(b.length==2){r=x;c=1;if(h==1&&w>1){c=x;r=1;}}else{r=x;c=nu(b,2);}if(r<1||c<1)throw V;if(r>h||c>w)throw R;return cv(K[x0+c-1]+(y0+r-1));}
function mt(b){if(ac(b,2,3))throw V;let v=ev(b[0]);if(v===null)throw X;if(!rf(b[1]))throw V;let t=b.length>2?Math.sign(nu(b,2)):1;let[w,h]=dm(b[1]);if(h>1&&w>1)throw X;let p=lk(v,cl(b[1]).map(gv),t);if(p<0)throw X;return p+1;}
function lr(a,b){if(ac(b,1,2))throw V;let t=tT(ev(b[0])),n=1;if(b.length>1)n=nu(b,1);if(n<0)throw V;return a=='LEFT'?t.slice(0,n):n?t.slice(-n):'';}
const H={COUNT:ct,IF:b=>{if(ac(b,2,3))throw V;let c=tB(ev(b[0]));return c?ev(b[1]):b.length>2?ev(b[2]):false;},VLOOKUP:vl,INDEX:ix,MATCH:mt,CONCAT:b=>{if(!b.length)throw V;let s='';for(let g of b)for(let x of rf(g)?cl(g):[g])s+=tT(rf(g)?cv(x):ev(x));return s;},LEFT:b=>lr('LEFT',b),RIGHT:b=>lr('RIGHT',b),LEN:b=>{if(ac(b,1,1))throw V;return tT(ev(b[0])).length;},DATE:b=>{if(ac(b,3,3))throw V;let s=(Date.UTC(nu(b,0),nu(b,1)-1,nu(b,2))-B)/864e5;if(!(s>=61&&s<=2958465))throw Z;return s;},YEAR:b=>ym('YEAR',b),MONTH:b=>ym('MONTH',b),DAY:b=>ym('DAY',b)};
function ym(a,b){if(ac(b,1,1))throw V;let s=nu(b,0);if(s<61||s>2958465)throw Z;let d=new Date(B+s*864e5);return a=='YEAR'?d.getUTCFullYear():a=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();}
function fn(a,b){if(a=='SUM'||a=='AVERAGE'||a=='MIN'||a=='MAX')return ag(a,b);let h=H[a];if(!h)throw N;return h(b);}
for(let id of fs.readdirSync(I)){
let ls=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n');
L={};A=[];
for(let ln of ls){
if(!ln)continue;
let t=ln.indexOf('\t');if(t<0)continue;
let r=ln.slice(0,t),c=ln.slice(t+1);
L[r]=c[0]=='='?{k:'f',v:c.slice(1)}:c[0]=="'"?{k:'s',v:c.slice(1)}:c=='TRUE'||c=='FALSE'?{k:'b',v:c=='TRUE'}:/^-?\d*\.?\d+$/.test(c)?{k:'n',v:+c}:{k:'s',v:c};
if(c[0]=='=')A.push(r);
}
for(let r of A){S=L[r].v;P=0;L[r].a=ex(1);wk(L[r].a,L[r].f=[]);}
for(let r of A)L[r].y=cy(r);
let o='';
for(let r of A){let v=gv(r);o+=r+'\t'+(v==null?'0':v.e||(typeof v=='string'?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':''+v))+'\n';}
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',o);
}
