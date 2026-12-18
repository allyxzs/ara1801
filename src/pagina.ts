export const pageHTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1801 — Bus Stop Departure Board</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 520px at 12% -10%,#38bdf833,transparent),radial-gradient(820px 520px at 112% 112%,#818cf82b,transparent),#070b14;color:#eef4fb}
.wrap{max-width:1180px;margin:auto;padding:22px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#dbe7f3;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#38bdf8,#818cf8);color:#0a0e16}
h1{font-size:clamp(30px,5vw,52px);margin:18px 0 4px;line-height:1.08}.sub{color:#a9bccd;max-width:760px;line-height:1.55}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:26px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.35);min-width:0}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin-top:18px}
.kpi{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:16px;min-width:0}
.kpi b{font-size:32px;display:block;overflow-wrap:anywhere}.kpi span{color:#a9bccd;font-size:13px;text-transform:uppercase;letter-spacing:.08em}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:13px 16px;border-radius:16px;background:rgba(255,255,255,.06);margin-top:10px;border-left:6px solid #38bdf8}
.row.warn{border-left-color:#f87171}.row.best{border-left-color:#818cf8;background:rgba(255,255,255,.1)}
textarea{width:100%;min-height:150px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:#050a12;color:#eef4fb;padding:14px;font-family:monospace}
.btn{border:0;border-radius:999px;padding:12px 24px;font-weight:800;background:linear-gradient(90deg,#38bdf8,#818cf8);color:#0a0e16;cursor:pointer;margin-top:12px}
.note{color:#93a7ba;font-size:14px;line-height:1.55;margin-top:18px}
.big{font-size:clamp(44px,7vw,72px);font-weight:800;line-height:1}
.flap-card{margin-top:20px;background:linear-gradient(180deg,rgba(56,189,248,.14),rgba(255,255,255,.05))}
.flap{display:grid;grid-template-columns:84px 1fr auto;gap:14px;align-items:center;background:#050b16;border:1px solid #38bdf855;border-radius:14px;padding:14px 18px;margin-top:10px;font-family:ui-monospace,monospace;position:relative;overflow:hidden}
.flap:after{content:"";position:absolute;left:0;right:0;top:50%;height:2px;background:rgba(255,255,255,.14)}
.flap .ln{color:#38bdf8;font-size:30px;font-weight:800}
.flap .dst{font-size:20px;font-weight:700;letter-spacing:.04em;overflow-wrap:anywhere}
.flap .tm{color:#818cf8;font-size:28px;font-weight:800;text-align:right}
.flap .tm small{display:block;color:#a9bccd;font-size:13px}
@keyframes flip{from{transform:rotateX(70deg);opacity:.2}to{transform:none;opacity:1}}
.flap{animation:flip .45s ease both}
@media(max-width:560px){.flap{grid-template-columns:64px 1fr}.flap .tm{grid-column:2;text-align:left}}
</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1801</strong></div>
<nav class="pill" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<section class="card flap-card"><h2 data-i18n="hero"></h2>
<p class="note"><span data-i18n="now"></span>: <strong id="now">–</strong></p>
<div id="board"></div>
<h2 data-i18n="board"></h2><div id="rows"></div></section>
<div class="kpis"><div class="kpi"><span data-i18n="next"></span><b id="k-next">–</b></div><div class="kpi"><span data-i18n="line"></span><b id="k-lines">–</b></div><div class="kpi"><span data-i18n="departures"></span><b id="k-deps">–</b></div><div class="kpi"><span data-i18n="status"></span><b id="k-running">–</b></div></div>
<section class="card" style="margin-top:18px"><h2 data-i18n="try"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input"></textarea><br><button class="btn" id="run" data-i18n="run"></button>
<p id="msg" class="note"></p></section>
<p class="note" data-i18n="limits"></p>
</div>
<script>
const I18N={"en":{"title":"Bus Stop Departure Board","subtitle":"Next buses from first/last bus and headways — private and offline.","hero":"Departure board","board":"Lines by next bus","line":"Line","destination":"Destination","next":"Next","away":"in","minutes":"min","first":"First","last":"Last","headway":"every","departures":"departures/day","span":"span","status":"Status","running":"running","ended":"ended","notstarted":"not started","now":"Reference time","try":"Build your board","tryhint":"Paste JSON like the example (now, lines with first/last/headway_min) and build locally.","run":"Build board","ok":"Board updated.","err":"Invalid JSON or lines.","limits":"Honest limits: schedules you provide, no real-time positions. Check the operator's official timetable."},"pt":{"title":"Quadro de Partidas do Ponto de Ônibus","subtitle":"Próximos ônibus a partir de primeiro/último e intervalos — privado e offline.","hero":"Quadro de partidas","board":"Linhas pelo próximo ônibus","line":"Linha","destination":"Destino","next":"Próximo","away":"em","minutes":"min","first":"Primeiro","last":"Último","headway":"a cada","departures":"partidas/dia","span":"amplitude","status":"Status","running":"operando","ended":"encerrado","notstarted":"não começou","now":"Horário de referência","try":"Monte seu quadro","tryhint":"Cole JSON como o exemplo (now, lines com first/last/headway_min) e monte localmente.","run":"Montar quadro","ok":"Quadro atualizado.","err":"JSON ou linhas inválidos.","limits":"Limites honestos: horários que você fornece, sem posição em tempo real. Confira a tabela oficial da operadora."},"es":{"title":"Tablero de Salidas de la Parada","subtitle":"Próximos autobuses desde primero/último e intervalos — privado y sin conexión.","hero":"Tablero de salidas","board":"Líneas por próximo autobús","line":"Línea","destination":"Destino","next":"Próximo","away":"en","minutes":"min","first":"Primero","last":"Último","headway":"cada","departures":"salidas/día","span":"amplitud","status":"Estado","running":"en servicio","ended":"terminado","notstarted":"sin empezar","now":"Hora de referencia","try":"Construye tu tablero","tryhint":"Pega JSON como el ejemplo (now, lines con first/last/headway_min) y construye localmente.","run":"Construir tablero","ok":"Tablero actualizado.","err":"JSON o líneas no válidos.","limits":"Límites honestos: horarios que tú aportas, sin posiciones en tiempo real. Consulta el horario oficial del operador."}};
let lang=localStorage.getItem("ara1801-lang")||"en"; if(!I18N[lang])lang="en";
let data=null;
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]||"");
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(data)render();}
function el(id){return document.getElementById(id);}
function render(){const d=data,t=I18N[lang];
 el("now").textContent=d.now;
 const first=d.lines.find(l=>l.next.length);
 el("k-next").textContent=first?first.line+" "+first.next[0].time:"–";
 el("k-lines").textContent=d.lines.length; el("k-deps").textContent=d.total_departures;
 el("k-running").textContent=d.lines.filter(l=>l.status==="running").length+"/"+d.lines.length;
 el("board").innerHTML=d.lines.map((l,i)=>'<div class="flap" style="animation-delay:'+(i*70)+'ms"><span class="ln">'+l.line+'</span><span class="dst">'+l.destination+'</span><span class="tm">'+(l.next.length?l.next[0].time:"--:--")+'<small>'+(l.next.length?t.away+" "+l.next[0].in_min+" "+t.minutes:t[l.status])+'</small></span></div>').join("");
 el("rows").innerHTML=d.lines.map(l=>'<div class="row'+(l.irregular_gaps?" warn":"")+'"><strong>'+l.line+" · "+l.destination+'</strong><span>'+t.next+": "+(l.next.map(x=>x.time).join(" · ")||"—")+" · "+t.first+" "+l.first+" · "+t.last+" "+l.last+" · "+t.headway+" "+l.headway_min+" "+t.minutes+" · "+l.departures+" "+t.departures+" · "+t.span+" "+l.span_hours+"h · "+t[l.status]+'</span></div>').join("");}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1801-lang",lang);apply();});
el("run").onclick=async()=>{try{const r=await fetch("/api/board",{method:"POST",headers:{"Content-Type":"application/json"},body:el("input").value});
 if(!r.ok)throw 0; data=await r.json(); render(); el("msg").textContent=I18N[lang].ok;}
 catch(e){el("msg").textContent=I18N[lang].err;}};
fetch("/api/demo").then(r=>r.json()).then(d=>{data=d;apply();});
el("input").value=JSON.stringify({"now":"07:42","lines":[{"line":"101","destination":"Centro","first":"05:30","last":"23:40","headway_min":10},{"line":"204","destination":"Universidade","first":"05:45","last":"23:15","headway_min":15},{"line":"310","destination":"Rodoviária","first":"06:00","last":"22:30","headway_min":12,"extra":["07:03"]},{"line":"412","destination":"Bairro Alto","first":"05:20","last":"23:50","headway_min":20},{"line":"518","destination":"Campus","first":"06:10","last":"22:10","headway_min":30}]},null,2);
apply();
</script></body></html>
`;
