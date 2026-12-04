import F from'node:fs';let{exp,log,min,max,abs}=Math,{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,W,H,L,r,c,b,Q,u,w=0,v,f,i,j,e,x,h,z,P,S,thr,q,cp,id,rem,lim,V=i=>r[i]+c[i]+b[i],y=n=>new Float64Array(n),A=y(3e3),B=y(3e3),R=y(3e3),U=y(99),G=y(160),D=y(99),T=(n,f)=>{for(let i=0;i<n;)f(i++)},k=x=>min(12,max(-12,x)),g=()=>{v^=v<<13;v^=v>>>17;v^=v<<5;return(v>>>0)/2**32},
a=(n,c)=>{let m=c.length,M=m+1,N=n+1;G[0]=0;U[n]=0;T(N,i=>{U[i]=k(U[i]);D[i]=exp(-U[i]/2);G[i+1]=G[i]+U[i]});
for(z=n;z--;)for(j=m;j--;){e=z+c[j];R[z*m+j]=e>n?0:exp((G[e]-G[z]-U[e])/2)}
for(i=0;i<=N;i++)for(j=M;j--;){x=i?A[(i-1)*M+j]*D[i-1]:0;z=i-1-c[j-1];z>=0&&(x+=A[z*M+j-1]*R[z*m+j-1]);A[i*M+j]=i||j?x:1}
B[N*M+m]=1;for(i=N+1;i--;)for(j=M;j--;)if(i-N||j-m){e=i+c[j];x=i<N?D[i]*B[(i+1)*M+j]:0;e<=n&&(x+=R[i*m+j]*B[(e+1)*M+j+1]);B[i*M+j]=x}
D.fill(0,0,N);q=A[N*M+m];for(z=0;z<n;z++)for(j=0;j<m;j++){e=z+c[j];if(e<=n){let p=A[z*M+j]*R[z*m+j]*B[(e+1)*M+j+1]/q;D[z]+=p;D[e]-=p}}
x=0;T(n,j=>{x+=D[j];G[j]=min(1-1e-9,max(1e-9,x))})},
t=d=>{w+=P*3;T(P,i=>{let[l,o,s,n,q]=L[i],p=q?c:r,x=q?r:c;for(j=n;j--;)U[j]=p[o+j*s]+b[o+j*s];a(n,l);for(j=n;j--;){let z=o+j*s;x[z]+=d*(k(log(G[j]/(1-G[j]))-p[z])-x[z])}})},
s=(l,g)=>{if(--u<0)throw 0;w++;let[c,o,d,n,q]=l,m=c.length,M=m+1,N=n+1,ok=(x,e)=>U[e]-U[x]==0&&(e==n||g[o+e*d]!=1);U[0]=0;T(N,i=>U[i+1]=U[i]+(g[o+i*d]==0));
for(i=0;i<=N;i++)for(j=M;j--;){x=i&&(i>n||g[o+(i-1)*d]!=1)?A[(i-1)*M+j]:0;z=i-1-c[j-1];z>=0&&ok(z,i-1)&&(x=x||A[z*M+j-1]);A[i*M+j]=i||j?x:1}
B[N*M+m]=1;for(i=N+1;i--;)for(j=M;j--;)if(i-N||j-m)B[i*M+j]=(i<=n&&(i==n||g[o+i*d]!=1)&&B[(i+1)*M+j])||(i+c[j]<=n&&ok(i,i+c[j])&&B[(i+c[j]+1)*M+j+1])?1:0;
if(!B[0])return 0;D.fill(0,0,N);for(x=n;x--;)for(j=m;j--;){e=x+c[j];if(A[x*M+j]&&e<=n&&ok(x,e)&&B[(e+1)*M+j+1]){D[x]++;D[e]--}}
x=0;for(j=0;j<n;j++){x+=D[j];i=o+j*d;if(g[i]<0){let cf=x>0,ce=0;for(let t=M;t--;)ce=ce||A[j*M+t]&&B[(j+1)*M+t]||t<m&&j>=c[t]&&A[(j-c[t])*M+t]&&U[j]-U[j-c[t]]==0&&B[(j+1)*M+t+1];if(cf^ce){g[i]=cf?1:0;let p=q+j;if(!G[p]){G[p]=1;Q.push(p)}}}}return 1},
p=(g,i)=>{Q=i||[...L.keys()];G.fill(0,0,P);Q.map(x=>G[x]=1);for(h=0;h<Q.length;h++)if(G[Q[h]]=0,!s(L[Q[h]],g))return 0;return 1},
d=g=>{let i=g.indexOf(-1);if(i<0)return g;let q=V(i)>0?1:0,x=0;T(2,j=>{if(!x){let h=g.slice();h[i]=j?1-q:q;if(p(h,[i/W|0,H+i%W]))x=d(h)}});return x},
m=([sd,sc,dp])=>{v=sd;r=y(S);c=y(S);b=y(S);T(S,i=>{r[i]=(g()-.5)*sc;c[i]=(g()-.5)*sc});for(cp of[12,8,10,15,20]){T(cp,()=>t(dp));f=Array.from(r,(x,i)=>V(i)>0?1:0);for(thr=5;thr<18;thr+=3){let h=f.map((x,i)=>abs(V(i))>thr?x:-1);u=16e2;try{x=p(h)&&d(h);if(x)return x}catch{}}}return 0},
n=id=>{x=F.readFileSync(I+'/'+id+'/puzzle.txt','utf8').trim().split('\n').map(l=>l.split(' ').map(Number).filter(x=>x));[W,H]=x[0];P=H+W;S=W*H;L=[];T(P,i=>L.push(i<H?[x[1+i],i*W,1,W,H]:[x[1+i],i-H,W,H,0]))},
o=(id,s)=>{F.mkdirSync(O+'/'+id,{recursive:true});x='';T(H,j=>{T(W,q=>x+=s[j*W+q]?'#':'.');x+='\n'});F.writeFileSync(O+'/'+id+'/solution.txt',x)},CFG=[[99,2,.7],[1,.2,.6],[999,1,.5],[7,2,.7],[3,.2,.6],[555,4,.7],[313,2,.8],[42,1,.6],[24,2,.7],[8,.5,.6]],un=[];
for(id of F.readdirSync(I)){n(id);x=m(CFG[0]);x?o(id,x):(o(id,f),un.push([id,f]))}
rem=un.length;for(let[id,fb]of un){n(id);f=fb;lim=w+(12e5-w)/rem--;x=0;for(let j=1;j<10&&w<=lim&&!x;)x=m(CFG[j++]);o(id,x||f)}
