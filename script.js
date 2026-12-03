var P=[
["Heavyweight tee","Men","240 gsm cotton · Regular fit",850,"tee","#7A1420"],
["Wool overcoat","Men","Recycled wool · Lined · Notch lapel",6900,"coat","#262A31"],
["Slim chinos","Men","Stretch twill · Tapered leg",2400,"pants","#51463A"],
["Oxford shirt","Men","Brushed cotton · Button-down collar",1850,"shirt","#33415C"],
["Velvet wrap dress","Women","Stretch velvet · Midi length",3900,"dress","#8E1A2C"],
["Ribbed knit top","Women","Soft knit · Fitted · Long sleeve",1450,"long","#44344D"],
["High-rise jeans","Women","Rigid denim · Straight leg",2700,"pants","#22304F"],
["Satin slip skirt","Women","Bias cut · Elastic waist",1900,"skirt","#6E1F34"],
["Kids hoodie","Children","400 gsm fleece · Kangaroo pocket",1500,"hood","#B01E2E"],
["Little bat tee","Children","Soft jersey · Gold bat print",650,"tee","#2C2F38"],
["Cord dungarees","Children","Organic cord · Adjustable straps",1700,"dung","#5E4635"],
["Baby sleepsuit","Children","Organic cotton · Zip front",950,"sleep","#4D3354"]];
var A=["S","M","L","XL"],K=["2–4 yrs","5–8 yrs","9–12 yrs"],BB=["0–6 mo","6–12 mo","12–24 mo"];
function sz(p){return p[4]=="sleep"?BB:p[1]=="Children"?K:A}
var BODY={tee:"M70 30L40 45L18 85L45 95L55 80V210H145V80L155 95L182 85L160 45L130 30Q100 55 70 30Z",
long:"M70 30L38 48L14 190L40 196L55 90V210H145V90L160 196L186 190L162 48L130 30Q100 55 70 30Z",
coat:"M70 30L38 48L14 205L40 211L55 90V228H145V90L160 211L186 205L162 48L130 30Q100 55 70 30Z",
pants:"M60 20H140L150 228H108L100 85L92 228H50Z",
dress:"M78 25H122L130 70L172 226H28L70 70Z",
skirt:"M62 50H138L174 222H26Z",
dung:"M78 18H122V68H146L152 228H110L100 110L90 228H48L54 68H78Z",
sleep:"M70 25L40 40L25 110L50 118L58 95L60 215H96L100 150L104 215H140L142 95L150 118L175 110L160 40L130 25Q100 50 70 25Z"};
function bat(){return '<path fill="#D4A84B" d="M100 96L93 89L78 86L85 95L81 106L92 101L100 108L108 101L119 106L115 95L122 86L107 89Z"/>'}
function det(t,b){
var n=b?"M70 30Q100 42 130 30":"M70 30Q100 58 130 30",s="";
if(t=="tee")s=n+(b?"":"")
else if(t=="long")s=n
else if(t=="shirt")s=b?"M56 72Q100 86 144 72":"M70 30L100 62L130 30M100 62V210M100 90h.1M100 120h.1M100 150h.1M100 180h.1";
else if(t=="hood")s=b?"M70 30Q100 -6 130 30Q100 48 70 30":"M70 30Q100 58 130 30M90 56V96M110 56V96M68 150H132L140 196H60Z";
else if(t=="coat")s=b?"M100 45V228":"M70 30L100 100L130 30M100 100V228M104 130h.1M104 160h.1";
else if(t=="pants")s="M60 38H140"+(b?"M64 60H94V92H64ZM106 60H136V92H106Z":"M100 38V86M62 42Q80 74 92 44");
else if(t=="dress")s=b?"M100 25V110M70 70H130":"M78 25Q100 52 122 25M70 70H130";
else if(t=="skirt")s="M62 66H138M90 66L66 220M110 66L134 220";
else if(t=="dung")s="M78 18L72 5M122 18L128 5"+(b?"M86 120H114V150H86Z":"M84 34H116V60H84Z");
else s=b?"M70 25Q100 38 130 25":"M70 25Q100 50 130 25M100 45V150";
var e=(!b&&(t=="tee"||t=="hood"||t=="dung"))?bat():"";
return '<path d="'+s+'" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'+e}
function svg(p,b,c){var t=p[4],k=t=="hood"?"long":t=="shirt"?"long":t;
return '<svg class="'+(b?"bk":"fr")+'" viewBox="0 0 200 240" role="img" aria-label="'+p[0]+(b?", back":", front")+'"><path d="'+BODY[k]+'" fill="'+p[5]+'" stroke="rgba(0,0,0,.5)" stroke-width="2.5" stroke-linejoin="round"/>'+det(t,b)+'</svg>'}
function $(i){return document.getElementById(i)}
function money(n){return "৳"+n.toLocaleString("en-US")}
var cur="All",cart=[];
var cats=["All","Men","Women","Children"];
cats.slice(1).forEach(function(k){var ps=P.filter(function(p){return p[1]==k}),b=document.createElement("button");b.className="tile";
b.innerHTML='<span class="pics">'+svg(ps[0],0).replace('class="fr"','')+svg(ps[1],0).replace('class="fr"','')+'</span><span class="lab"><span class="tn">'+k+'</span><small>Shop '+ps.length+' pieces</small></span>';
b.onclick=function(){setCat(k);$("shop").scrollIntoView()};$("tiles").appendChild(b)});
cats.forEach(function(k){var b=document.createElement("button");b.className="tab";b.textContent=k;b.onclick=function(){setCat(k)};$("tabs").appendChild(b)});
function setCat(k){cur=k;[].forEach.call($("tabs").children,function(x){x.setAttribute("aria-pressed",x.textContent==k)});draw()}
var io=window.IntersectionObserver?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1}):{observe:function(e){e.classList.add("in")}};
function draw(){var g=$("grid");g.innerHTML="";
P.forEach(function(p,i){if(cur!="All"&&p[1]!=cur)return;
var c=document.createElement("article");c.className="card";
c.innerHTML='<div class="art">'+svg(p,0)+svg(p,1)+'<button class="flipb">Back</button></div><h3>'+p[0]+'</h3><p>'+p[2]+'</p><div class="buy"><b>'+money(p[3])+'</b><select aria-label="Size">'+sz(p).map(function(s){return "<option>"+s+"</option>"}).join("")+'</select><button class="add" data-i="'+i+'">Add to bag</button></div>';
c.style.animationDelay=(g.children.length%4*90)+"ms";g.appendChild(c);io.observe(c)})}
$("grid").addEventListener("click",function(e){
var f=e.target.closest(".flipb");if(f){var c=f.closest(".card");c.classList.toggle("flip");f.textContent=c.classList.contains("flip")?"Front":"Back";return}
var a=e.target.closest(".add");if(!a)return;var i=+a.dataset.i,s=a.parentNode.querySelector("select").value;
var x=cart.filter(function(l){return l.i==i&&l.s==s})[0];if(x)x.q++;else cart.push({i:i,s:s,q:1});
a.textContent="Added ✓";setTimeout(function(){a.textContent="Add to bag"},1200);upd()});
function tot(){return cart.reduce(function(t,l){return t+P[l.i][3]*l.q},0)}
function upd(){var n=cart.reduce(function(t,l){return t+l.q},0);$("bagb").textContent="Bag ("+n+")";var bb=$("bagb");bb.classList.remove("bump");void bb.offsetWidth;if(n)bb.classList.add("bump");
var h="";if(!cart.length)h='<div class="empty">Your bag is empty.<br>Add a piece from the collection.</div>';
else{cart.forEach(function(l,k){var p=P[l.i];h+='<div class="it"><div class="th">'+svg(p,0).replace('class="fr"','')+'</div><div><h4>'+p[0]+'</h4><small>Size '+l.s+' · '+money(p[3])+'</small><div class="q"><button data-k="'+k+'" data-d="-1" aria-label="Fewer">−</button>'+l.q+'<button data-k="'+k+'" data-d="1" aria-label="More">+</button></div></div><div><b>'+money(p[3]*l.q)+'</b><br><button class="rm" data-k="'+k+'" data-d="0">Remove</button></div></div>'});
h+='<div class="tot"><span>Total (free delivery)</span><b>'+money(tot())+'</b></div><button class="big" id="co">Checkout</button>'}
$("p1").innerHTML=h;[].forEach.call(document.querySelectorAll(".sum"),function(s){s.textContent=money(tot())})}
$("p1").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
if(b.id=="co"){show("p2","Checkout");return}var k=+b.dataset.k,d=+b.dataset.d;if(isNaN(k))return;
if(d==0)cart.splice(k,1);else{cart[k].q+=d;if(cart[k].q<1)cart.splice(k,1)}upd()});
function show(id,t){["p1","p2","p3"].forEach(function(x){$(x).classList.toggle("on",x==id)});$("dt").textContent=t;$("dr").scrollTop=0}
function open(){document.body.classList.add("open")}
function close(){document.body.classList.remove("open")}
$("bagb").onclick=function(){if($("p3").classList.contains("on"))show("p1","Your bag");open()};
$("cl").onclick=close;$("ov").onclick=close;document.addEventListener("keydown",function(e){if(e.key=="Escape")close()});
$("bk").onclick=function(){show("p1","Your bag")};
$("p2").onsubmit=function(e){e.preventDefault();if(!cart.length){show("p1","Your bag");return}
var f=e.target,id="DF-"+Math.floor(1000+Math.random()*9000),t=tot();
$("p3").innerHTML='<div class="ok"><div style="font-size:42px">🦇</div><h3>Order placed</h3><p>Thank you, '+f.n.value.replace(/</g,"&lt;")+'. Your order number is <b style="color:var(--fg)">'+id+'</b>.<br>Total '+money(t)+' · '+f.m.value+'<br><br>This is a demo, so no real order was sent.</p></div><a class="btn p" style="text-align:center" href="https://www.facebook.com/draculashop001/" target="_blank" rel="noopener">Message us on Facebook</a><button class="lnk" id="more" style="align-self:center">Continue shopping</button>';
cart=[];upd();f.reset();show("p3","Order confirmed");$("more").onclick=function(){close();show("p1","Your bag")}};
setCat("All");upd();[].forEach.call(document.querySelectorAll(".head,.tile,.steps>div,.trust>div"),function(e){e.classList.add("rv0");io.observe(e)});
