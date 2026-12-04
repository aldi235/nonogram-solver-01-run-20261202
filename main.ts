import{mkdirSync as M,readdirSync as C,readFileSync as F,writeFileSync as S}from'node:fs';let{abs,exp,log,max,min,tanh}=Math,I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',W,H,L,r,c,b,Q,Z,u,w=0,v,f,
y=n=>new Float64Array(n),A=y(2e4),B=y(2e4),R=y(2e4),E=y(160),U=y(160),G=y(160),Y=y(160),J=y(2e4),K=y(2e4),D=y(160),P=y(160),
T=(n,f)=>{for(let i=0;i<n;)f(i++)},k=x=>max(-12,min(12,x)),g=()=>{v^=v<<13;v^=v>>>17;v^=v<<5;return(v>>>0)/2**32},
z=()=>Array.from(r,(x,i)=>x+c[i]+b[i]>0?1:0),a=(n,c)=>{let m=c.length,M=m+1,h=e=>e<n?e+1:n;G[0]=0;
T(n,i=>{U[i]=k(U[i]);Y[i]=exp(-U[i]/2);G[i+1]=G[i]+U[i]});
for(let s=0;s<=n;s++)for(let j=0;j<m;j++){let e=s+c[j];R[s*m+j]=e>n?0:exp((G[e]-G[s]-(e<n?U[e]:0))/2)}
A.fill(0);B.fill(0);E.fill(0);A[0]=1;for(let i=0;i<=n;i++)for(let j=0;j<M;j++){let x=A[i*M+j];if(!x)continue;if(i<n)A[(i+1)*M+j]+=x*Y[i];if(j<m){let e=i+c[j];if(e<=n)A[h(e)*M+j+1]+=x*R[i*m+j]}}
B[n*M+m]=1;for(let i=n;i>=0;i--)for(let j=m;j>=0;j--){if(i==n&&j==m)continue;let x=0;if(i<n)x+=Y[i]*B[(i+1)*M+j];if(j<m){let e=i+c[j];if(e<=n)x+=R[i*m+j]*B[h(e)*M+j+1]}B[i*M+j]=x}
let q=A[n*M+m];for(let s=0;s<=n;s++)for(let j=0;j<m;j++){let e=s+c[j];if(e>n)continue;let p=A[s*M+j]*R[s*m+j]*B[h(e)*M+j+1]/q;if(p>1e-12){E[s]+=p;E[e]-=p}}
let x=0;T(n,j=>{x+=E[j];G[j]=min(1-1e-9,max(1e-9,x))})},
t=(d,e)=>{w+=(W+H)*3;T(H+W,i=>{let[l,o,s,n]=L[i],p=i<H?c:r,q=i<H?r:c;
for(let j=0;j<n;j++)U[j]=p[o+j*s]+b[o+j*s];a(n,l);for(let j=0;j<n;j++){let x=o+j*s;q[x]=(1-d)*q[x]+d*k(log(G[j]/(1-G[j]))-p[x])}});
if(e)T(W*H,i=>b[i]+=e*tanh((r[i]+c[i]+b[i])/2))},s=(l,g)=>{if(--u<0)throw 0;w++;let[c,o,d,n,q]=l,m=c.length,M=m+1,ok=(x,e)=>P[e]-P[x]==0&&(e==n||g[o+e*d]!=1);
T(n,i=>P[i+1]=P[i]+(g[o+i*d]==0));J.fill(0);K.fill(0);D.fill(0);J[0]=1;for(let i=0;i<=n;i++)for(let j=0;j<M;j++){if(!J[i*M+j])continue;if(i<n&&g[o+i*d]!=1)J[(i+1)*M+j]=1;if(j<m){let e=i+c[j];if(e<=n&&ok(i,e))J[min(n,e+1)*M+j+1]=1}}
K[n*M+m]=1;for(let i=n;i>=0;i--)for(let j=m;j>=0;j--){if(i==n&&j==m)continue;let x=0;if(i<n&&g[o+i*d]!=1&&K[(i+1)*M+j])x=1;if(!x&&j<m){let e=i+c[j];if(e<=n&&ok(i,e)&&K[min(n,e+1)*M+j+1])x=1}K[i*M+j]=x}
if(!K[0])return 0;for(let x=0;x<=n;x++)for(let j=0;j<m;j++){let e=x+c[j];if(J[x*M+j]&&e<=n&&ok(x,e)&&K[min(n,e+1)*M+j+1]){D[x]++;D[e]--}}
let x=0;for(let j=0;j<n;j++){x+=D[j];let i=o+j*d;if(g[i]>=0)continue;let cf=x>0,ce=0;
for(let q=0;q<M;q++)if(J[j*M+q]&&K[(j+1)*M+q]){ce=1;break}
if(!ce)for(let q=0;q<m;q++){let s=j-c[q];if(s>=0&&J[s*M+q]&&P[j]-P[s]==0&&K[(j+1)*M+q+1]){ce=1;break}}
if(cf^ce){g[i]=cf?1:0;let p=q+j;if(!Z[p]){Z[p]=1;Q.push(p)}}else if(!cf&&!ce)return 0}return 1},p=(g,i)=>{Q=(i||[...L.keys()]).slice();Z=y(H+W);Q.map(x=>Z[x]=1);
for(let h=0;h<Q.length;h++){Z[Q[h]]=0;if(!s(L[Q[h]],g))return 0}return 1},d=g=>{let bi=g.indexOf(-1);if(bi<0)return g;let q=r[bi]+c[bi]+b[bi]>0?1:0,res=null;
T(2,i=>{if(res)return;let h=g.slice();h[bi]=i?1-q:q;if(p(h,[bi/W|0,H+bi%W]))res=d(h)});return res},
j=(a,s)=>{v=a;r=y(W*H);c=y(W*H);b=y(W*H);T(W*H,i=>{r[i]=(g()-.5)*s;c[i]=(g()-.5)*s})},
m=(a,s,q,e)=>{j(a,s);let x=e?[20,20,20,30,30]:[12,8,10,15,20],y=e?[8,11,14,17]:[5,8,11];
for(let cp of x){T(cp,()=>t(q,e));f=z();for(let thr of y){let g=Array(W*H).fill(-1);
T(W*H,i=>{let l=r[i]+c[i]+b[i];if(abs(l)>thr)g[i]=l>0?1:0});
u=1600;try{if(p(g)){let s=d(g);if(s)return s}}catch{}}}return null},
e=()=>{j(1,.2);T(25,()=>t(.6,0));let x=Array(W*H).fill(-1);for(let q=0;q<160;q++){T(3,()=>t(.6,0));let i=[...x.keys()].filter(i=>x[i]<0);
if(i.length<=400){let g=x.slice();u=2500;try{if(p(g)){let s=d(g);if(s)return s}}catch{}}
if(i.length<40)break;i.sort((a,b)=>abs(r[b]+c[b])-abs(r[a]+c[a]));
let k=max(1,i.length*.03|0);T(k,j=>{let q=i[j];x[q]=r[q]+c[q]>0?1:0;b[q]=x[q]?25:-25})}
f=z();return null},n=id=>{let t=F(I+'/'+id+'/puzzle.txt','utf8').trim().split('\n').map(l=>l.split(/\s+/).map(Number).filter(x=>x>0));
[W,H]=t[0];L=[];T(H+W,i=>L.push(i<H?[t[1+i],i*W,1,W,H]:[t[1+i],i-H,W,H,0]));r=y(W*H);c=y(W*H);b=y(W*H)},
o=(id,s)=>{M(O+'/'+id,{recursive:true});let x='';T(H,y=>{T(W,q=>x+=s[y*W+q]>0?'#':'.');x+='\n'});S(O+'/'+id+'/solution.txt',x)};let un=[];for(let id of C(I).sort()){n(id);let g=Array(W*H).fill(-1),s=null;u=1e5;
try{if(p(g)&&g.filter(x=>x<0).length<251){u=8000;s=d(g)}}catch{}
s=s||m(1,.2,.6,0);if(s)o(id,s);else un.push([id,f])}
for(let[id,fb]of un){n(id);f=fb;let s=null;for(let cfg of[[999,1,.5,0],0,[1,.2,.6,.01],[424242,2,.7,0],[1,.2,.6,.02],[7,.5,.55,0],[555,.3,.5,0]]){
if(w>1e6)break;s=cfg?m(...cfg):e();if(s)break}o(id,s||f)}
