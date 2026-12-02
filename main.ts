import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
let I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',mn=Math.min,mx=Math.max,W,H,L,rm,cm,bs,Q,IQ,BUD,GW=0,seed=1,FB;
let FA=n=>new Float64Array(n),A=FA(2e4),B=FA(2e4),RW=FA(2e4),df=FA(160),u=FA(160),mg=FA(160),wf=FA(160),we=FA(160),F=new Uint8Array(2e4),Bb=new Uint8Array(2e4),D=new Int16Array(160),P0=new Int16Array(160);
function rng(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296}
function lm(n,c){let m=c.length,M=m+1;
for(let i=0;i<n;i++){let x=mx(-12,mn(12,u[i]));wf[i]=Math.exp(x/2);we[i]=Math.exp(-x/2)}
for(let s=0;s<=n;s++)for(let k=0;k<m;k++){let e=s+c[k];if(e>n){RW[s*m+k]=0;continue}let p=e<n?we[e]:1;for(let j=s;j<e;j++)p*=wf[j];RW[s*m+k]=p}
A.fill(0,0,(n+1)*M);B.fill(0,0,(n+1)*M);df.fill(0,0,n+1);A[0]=1;
for(let i=0;i<=n;i++)for(let k=0;k<=m;k++){let v=A[i*M+k];if(!v)continue;if(i<n)A[(i+1)*M+k]+=v*we[i];if(k<m){let e=i+c[k];if(e<=n)A[mn(n,e+1)*M+k+1]+=v*RW[i*m+k]}}
B[n*M+m]=1;
for(let i=n;i>=0;i--)for(let k=m;k>=0;k--){if(i==n&&k==m)continue;let v=0;if(i<n)v+=we[i]*B[(i+1)*M+k];if(k<m){let e=i+c[k];if(e<=n)v+=RW[i*m+k]*B[mn(n,e+1)*M+k+1]}B[i*M+k]=v}
let Z=A[n*M+m];
for(let s=0;s<=n;s++)for(let k=0;k<m;k++){let e=s+c[k];if(e>n)continue;let p=A[s*M+k]*RW[s*m+k]*B[mn(n,e+1)*M+k+1]/Z;if(p>1e-12){df[s]+=p;df[e]-=p}}
let r=0;for(let j=0;j<n;j++){r+=df[j];mg[j]=mn(1-1e-9,mx(1e-9,r))}}
function bp(damp,gamma){GW+=(W+H)*3;
for(let li=0;li<H+W;li++){let d=L[li],a=li<H?cm:rm,b=li<H?rm:cm;
for(let j=0;j<d.n;j++)u[j]=a[d.o+j*d.d]+bs[d.o+j*d.d];
lm(d.n,d.c);
for(let j=0;j<d.n;j++){let i=d.o+j*d.d,msg=mx(-12,mn(12,Math.log(mg[j]/(1-mg[j]))-a[i]));b[i]=(1-damp)*b[i]+damp*msg}}
if(gamma)for(let i=0;i<W*H;i++)bs[i]+=gamma*Math.tanh((rm[i]+cm[i]+bs[i])/2)}
function ls(d,g){if(--BUD<0)throw 0;GW++;
let{n,o}=d,c=d.c,m=c.length,dd=d.d,M=m+1;
for(let i=0;i<n;i++)P0[i+1]=P0[i]+(g[o+i*dd]==0);
F.fill(0,0,(n+1)*M);Bb.fill(0,0,(n+1)*M);D.fill(0,0,n+1);F[0]=1;
for(let i=0;i<=n;i++)for(let k=0;k<=m;k++)if(F[i*M+k]){if(i<n&&g[o+i*dd]!=1)F[(i+1)*M+k]=1;if(k<m){let e=i+c[k];if(e<=n&&P0[e]-P0[i]==0&&(e==n||g[o+e*dd]!=1))F[mn(n,e+1)*M+k+1]=1}}
Bb[n*M+m]=1;
for(let i=n;i>=0;i--)for(let k=m;k>=0;k--){if(i==n&&k==m)continue;let ok=0;if(i<n&&g[o+i*dd]!=1&&Bb[(i+1)*M+k])ok=1;if(!ok&&k<m){let e=i+c[k];if(e<=n&&P0[e]-P0[i]==0&&(e==n||g[o+e*dd]!=1)&&Bb[mn(n,e+1)*M+k+1])ok=1}Bb[i*M+k]=ok}
if(!Bb[0])return 0;
for(let s=0;s<=n;s++)for(let k=0;k<m;k++)if(F[s*M+k]){let e=s+c[k];if(e<=n&&P0[e]-P0[s]==0&&(e==n||g[o+e*dd]!=1)&&Bb[mn(n,e+1)*M+k+1]){D[s]++;D[e]--}}
let r=0;
for(let j=0;j<n;j++){r+=D[j];let idx=o+j*dd;if(g[idx]>=0)continue;let cf=r>0,ce=0;
for(let k=0;k<=m;k++)if(F[j*M+k]&&Bb[(j+1)*M+k]){ce=1;break}
if(!ce)for(let k=0;k<m;k++){let s=j-c[k];if(s>=0&&F[s*M+k]&&P0[j]-P0[s]==0&&Bb[(j+1)*M+k+1]){ce=1;break}}
if(cf^ce){g[idx]=cf?1:0;let p=d.q+j;if(!IQ[p]){IQ[p]=1;Q.push(p)}}else if(!cf&&!ce)return 0}
return 1}
function prop(g,init){Q=(init||L.map((_,i)=>i)).slice();IQ=new Uint8Array(H+W);for(let p of Q)IQ[p]=1;
for(let h=0;h<Q.length;h++){IQ[Q[h]]=0;if(!ls(L[Q[h]],g))return 0}return 1}
function dfs(g){let ru=new Int16Array(H),cu=new Int16Array(W),bi=-1,bv=1e9;
for(let i=0;i<W*H;i++)if(g[i]<0){ru[i/W|0]++;cu[i%W]++}
for(let i=0;i<W*H;i++)if(g[i]<0&&ru[i/W|0]+cu[i%W]<bv){bv=ru[i/W|0]+cu[i%W];bi=i}
if(bi<0)return g;
let f=rm[bi]+cm[bi]+bs[bi]>0?1:0;
for(let t=0;t<2;t++){let h=g.slice();h[bi]=t?1-f:f;if(prop(h,[bi/W|0,H+bi%W])){let r=dfs(h);if(r)return r}}
return null}
function att(thr){let g=new Int8Array(W*H).fill(-1);
for(let i=0;i<W*H;i++){let l=rm[i]+cm[i]+bs[i];if(Math.abs(l)>thr)g[i]=l>0?1:0}
BUD=1600;try{if(prop(g))return dfs(g)}catch(e){}return null}
function init(sd,scale){seed=sd;rm=FA(W*H);cm=FA(W*H);bs=FA(W*H);
for(let i=0;i<W*H;i++){rm[i]=(rng()-0.5)*scale;cm[i]=(rng()-0.5)*scale}}
function runBP(sd,scale,damp,gamma){init(sd,scale);
let cps=gamma?[20,40,60,90,120]:[12,20,30,45,65],thrs=gamma?[8,11,14,17]:[5,8,11],done=0;
for(let cp of cps){while(done<cp){bp(damp,gamma);done++}
FB=Int8Array.from(rm,(v,i)=>v+cm[i]+bs[i]>0?1:0);
for(let thr of thrs){let s=att(thr);if(s)return s}}
return null}
function dec(){init(1,0.2);
for(let i=0;i<25;i++)bp(0.6,0);
let fixed=new Int8Array(W*H).fill(-1);
for(let round=0;round<160;round++){for(let i=0;i<3;i++)bp(0.6,0);
let idx=[...fixed.keys()].filter(i=>fixed[i]<0);
if(idx.length<=400){let g=fixed.slice();BUD=2500;try{if(prop(g)){let s=dfs(g);if(s)return s}}catch(e){}}
if(idx.length<40)break;
idx.sort((a,b)=>Math.abs(rm[b]+cm[b])-Math.abs(rm[a]+cm[a]));
let k=mx(1,idx.length*0.03|0);
for(let j=0;j<k;j++){let i=idx[j];fixed[i]=rm[i]+cm[i]>0?1:0;bs[i]=fixed[i]?25:-25}}
FB=Int8Array.from(rm,(v,i)=>v+cm[i]+bs[i]>0?1:0);return null}
function load(id){let t=readFileSync(join(I,id,'puzzle.txt'),'utf8').trim().split('\n');
[W,H]=t[0].trim().split(/\s+/).map(Number);
let cl=i=>(t[i]??'').trim().split(/\s+/).map(Number).filter(x=>x>0);
L=[];for(let y=0;y<H;y++)L.push({c:cl(1+y),o:y*W,d:1,n:W,q:H});
for(let x=0;x<W;x++)L.push({c:cl(1+H+x),o:x,d:W,n:H,q:0});
rm=FA(W*H);cm=FA(W*H);bs=FA(W*H)}
function out(id,sol){mkdirSync(join(O,id),{recursive:true});
writeFileSync(join(O,id,'solution.txt'),Array.from({length:H},(_,y)=>Array.from(sol.slice(y*W,y*W+W),v=>v>0?'#':'.').join('')).join('\n')+'\n')}
let unsolved=[];
for(let id of readdirSync(I).sort()){load(id);
let sol=null,g0=new Int8Array(W*H).fill(-1);BUD=1e5;
try{if(prop(g0)){let unk=0;for(let v of g0)if(v<0)unk++;FB=g0.map(v=>v>0?1:0);if(unk<=250){BUD=8000;sol=dfs(g0)}}}catch(e){}
if(!sol)sol=runBP(1,0.2,0.6,0);
if(sol)out(id,sol);else unsolved.push([id,FB])}
for(let[id,fb]of unsolved){load(id);FB=fb;let sol=null;
for(let cfg of[[999,1,0.5,0],0,[1,0.2,0.6,0.01],[424242,2,0.7,0],[1,0.2,0.6,0.02]]){
if(GW>1e6)break;sol=cfg?runBP(...cfg):dec();if(sol)break}
out(id,sol||FB)}
