const $=s=>document.querySelector(s),D=$("#demo"),V=id=>+$("#"+id).value;
const R=(id,a,b,v,s=1)=>`<input type=range id=${id} min=${a} max=${b} step=${s} value=${v}>`;
const B=(id,t)=>`<button id=${id}>${t}</button>`;
const demos={
lr(){const P=[[1,25],[2,35],[3,50]];
D.innerHTML=`<b>Fit the line to the fare data</b><br>b1 (₹ per km): <b id=a></b>${R("b1",0,30,5,.5)}b0 (start charge): <b id=c></b>${R("b0",0,40,0,.5)}<svg id=g viewBox="0 0 300 160" width="100%"></svg><p id=o></p>${B("f","Best fit")}`;
const u=()=>{const m=V("b1"),c=V("b0"),X=x=>20+x*50,Y=y=>150-y*.7;$("#a").textContent=m;$("#c").textContent=c;
const e=P.reduce((s,[x,y])=>s+(y-c-m*x)**2,0)/3;
$("#g").innerHTML=`<line x1=${X(0)} y1=${Y(c)} x2=${X(5)} y2=${Y(c+5*m)} stroke="var(--a)" stroke-width=3 />`+P.map(([x,y])=>`<circle cx=${X(x)} cy=${Y(y)} r=5 fill="#e11d48" />`).join("");
$("#o").innerHTML=`Error (MSE) = <b>${e.toFixed(1)}</b>. Try to make it small. Fare for 5 km = ₹${(c+5*m).toFixed(0)}`};
document.oninput=u;$("#f").onclick=()=>{$("#b1").value=12.5;$("#b0").value=11.5;u()};u()},
lg(){D.innerHTML=`Spam words in the email: <b id=w></b>${R("x",0,8,1)}<div style="background:#ccc;border-radius:9px"><div id=bar style="height:18px;border-radius:9px;background:var(--a)"></div></div><p id=o></p>`;
const u=()=>{const x=V("x"),z=-3+x,p=1/(1+Math.exp(-z));$("#w").textContent=x;$("#bar").style.width=p*100+"%";$("#o").innerHTML=`z = ${z}, probability p = <b>${p.toFixed(2)}</b> → <b>${p>=.5?"Spam":"Not spam"}</b>`};document.oninput=u;u()},
dt(){D.innerHTML=`Is it raining? <select id=r><option>No<option>Yes</select> Is it too hot? <select id=h><option>No<option>Yes</select><p id=o></p>`;
const u=()=>{const r=$("#r").value=="Yes",h=$("#h").value=="Yes";$("#o").innerHTML=r?"Rain → <b>Don't play</b>":h?"Dry but hot → <b>Don't play</b>":"Dry and not hot → <b>Play</b>"};document.oninput=u;u()},
kn(){const P=[["A (Apple)",1],["B (Apple)",1.41],["C (Orange)",3],["D (Orange)",5.66],["E (Orange)",6]];
D.innerHTML=`Points sorted by distance from the new fruit. Change K and watch the vote (E is an extra orange at distance 6).<br>K = <b id=k></b>${R("x",1,5,3,2)}<p id=o></p>`;
const u=()=>{const k=V("x"),n=P.slice(0,k),a=n.filter(p=>p[0].includes("Apple")).length;$("#k").textContent=k;$("#o").innerHTML=`Nearest ${k}: ${n.map(p=>p[0]).join(", ")}<br>Apple ${a} – Orange ${k-a} → <b>${a>k-a?"Apple":"Orange"}</b>`};document.oninput=u;u()},
km(){const M=[10,12,14,80,85,90];let c=[12,14],r=0;const S="Marks: 10, 12, 14, 80, 85, 90. Start centres: 12 and 14. Press Next round.";
D.innerHTML=`<p id=o>${S}</p>${B("s","Next round")}${B("z","Reset")}`;
$("#s").onclick=()=>{const g=M.map(m=>Math.abs(m-c[0])<=Math.abs(m-c[1])?0:1),G=[0,1].map(i=>M.filter((_,j)=>g[j]==i)),n=G.map(a=>a.reduce((x,y)=>x+y,0)/a.length),same=n.every((v,i)=>v==c[i]);c=n;r++;
$("#o").innerHTML=`Round ${r}: groups [${G[0]}] and [${G[1]}]<br>New centres: ${c.map(v=>v.toFixed(2)).join(" and ")}${same?"<br><b>No change, so stop.</b>":""}`};
$("#z").onclick=()=>{c=[12,14];r=0;$("#o").innerHTML=S}},
hc(){let C=[1,2,6,7,15].map(x=>[x]),L="";
D.innerHTML=`<p id=o></p>${B("s","Merge next")}${B("z","Reset")}`;
const u=()=>$("#o").innerHTML=`Clusters: ${C.map(a=>"["+a+"]").join(" ")}${L}`;
$("#s").onclick=()=>{if(C.length<2)return;let b=[1e9];C.forEach((a,i)=>C.forEach((e,j)=>{if(j>i){const d=Math.min(...a.flatMap(x=>e.map(y=>Math.abs(x-y))));if(d<b[0])b=[d,i,j]}}));
const[d,i,j]=b;L+=`<br>Merge [${C[i]}] + [${C[j]}] at distance ${d}`;C[i]=C[i].concat(C[j]);C.splice(j,1);u()};
$("#z").onclick=()=>{C=[1,2,6,7,15].map(x=>[x]);L="";u()};u()},
pc(){D.innerHTML=`Eigenvalue 1: <b id=a></b>${R("x",1,9,4)}(eigenvalue 2 is fixed at 1)<p id=o></p>`;
const u=()=>{const l=V("x"),p=l/(l+1)*100;$("#a").textContent=l;$("#o").innerHTML=`PC1 keeps <b>${p.toFixed(0)}%</b> of the information and loses ${(100-p).toFixed(0)}%.`};document.oninput=u;u()},
ar(){const I=["bread","butter","milk","eggs"],K=[["bread","butter","milk"],["bread","butter"],["bread","eggs"],["milk","eggs"],["bread","butter","eggs"]],S=i=>`<select id=${i}>${I.map(x=>`<option>${x}`).join("")}</select>`;
D.innerHTML=`If a customer buys ${S("p")} then they also buy ${S("q")}<p id=o></p>`;$("#q").selectedIndex=1;
const u=()=>{const p=$("#p").value,q=$("#q").value;if(p==q){$("#o").textContent="Choose two different items.";return}
const a=K.filter(b=>b.includes(p)).length,n=K.filter(b=>b.includes(q)).length,t=K.filter(b=>b.includes(p)&&b.includes(q)).length,c=t/a;
$("#o").innerHTML=`Support = ${t}/5 = <b>${(t/5*100).toFixed(0)}%</b><br>Confidence = ${t}/${a} = <b>${(c*100).toFixed(0)}%</b><br>Lift = <b>${(c/(n/5)).toFixed(2)}</b> ${c/(n/5)>1?"(positive link)":"(no real link)"}`};document.oninput=u;u()}};
demos[document.body.dataset.d]();
