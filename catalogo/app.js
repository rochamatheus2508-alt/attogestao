
/* galeria de fotos + visualizador */
(function(){
  var css = `
.gal{position:relative;overflow:hidden;background:#1b1622;max-width:100%;display:flex;flex-direction:column;justify-content:center;min-width:0}
@media (min-width:720px){.gal{min-height:100%;align-self:stretch}}
.gal-bg{position:absolute;inset:-30px;width:calc(100% + 60px);height:calc(100% + 60px);object-fit:cover;filter:blur(28px) saturate(1.1);opacity:.55;transform:scale(1.05)}
.gal-main{position:relative;display:block;width:100%;aspect-ratio:1/1;border:0;padding:0;margin:0;background:none;cursor:zoom-in}
.gal-main img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block}
.gal-zoom{position:absolute;right:10px;top:10px;display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;background:rgba(0,0,0,.55);color:#fff;font-size:12px;font-weight:700;pointer-events:none}
.gal-nav{position:absolute;top:50%;transform:translateY(-50%);width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.9);color:#221a2e;font-size:20px;line-height:1;cursor:pointer;display:grid;place-items:center;box-shadow:0 2px 8px rgba(0,0,0,.25)}
.gal-nav.p{left:10px}.gal-nav.n{right:10px}
.gal-ths{position:relative;display:flex;gap:8px;padding:10px;overflow-x:auto;justify-content:center}
.gal-th{flex:0 0 auto;width:54px;height:54px;border-radius:8px;overflow:hidden;border:2px solid transparent;padding:0;background:#000;cursor:pointer;opacity:.7}
.gal-th[aria-current="true"]{border-color:#fff;opacity:1}
.gal-th img{width:100%;height:100%;object-fit:cover;display:block}
.lb{position:fixed;inset:0;z-index:1000;background:rgba(10,8,14,.96);display:flex;flex-direction:column}
.lb[hidden]{display:none!important}
.lb-top{display:flex;justify-content:space-between;align-items:center;color:#fff;padding:calc(10px + env(safe-area-inset-top,0px)) max(16px,env(safe-area-inset-right,0px)) 10px max(16px,env(safe-area-inset-left,0px));font-weight:700}
.lb-top button{background:rgba(255,255,255,.12);color:#fff;border:0;border-radius:999px;padding:8px 14px;font-weight:700;cursor:pointer;font-size:14px}
.lb-sc{flex:1;min-height:0;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.lb-sc::-webkit-scrollbar{display:none}
.lb-sl{flex:0 0 100%;height:100%;box-sizing:border-box;scroll-snap-align:center;display:grid;place-items:center;padding:8px 16px calc(16px + env(safe-area-inset-bottom,0px))}
.lb-sl img{max-width:100%;max-height:calc(100dvh - 100px);object-fit:contain;display:block}
.lb .gal-nav{background:rgba(255,255,255,.14);color:#fff}
.apd{font-size:.68em;font-weight:600;color:var(--muted);margin-right:5px;letter-spacing:0}
.fx-list{margin:2px 0 0;padding:12px 14px;border:1px solid var(--line);border-radius:12px;display:flex;flex-direction:column;gap:8px}
.fx-list h4{margin:0 0 2px;font-size:11px;font-family:var(--f-mono,monospace);letter-spacing:.08em;text-transform:uppercase;color:var(--muted);font-weight:600}
.fx-it{display:flex;align-items:baseline;gap:8px;min-width:0}
.fx-it span{min-width:0;overflow-wrap:anywhere}
.fx-it i{flex:1;border-bottom:1px dotted var(--line);transform:translateY(-4px);min-width:16px}
.fx-it b{font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-obs{font-size:12.5px;color:var(--muted)}
@media (max-width:719px){.lb .gal-nav{display:none}}
`;
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
})();
/* Black: estilos e espaços na página, injetados aqui */
(function(){
  const st = document.createElement("style");
  st.textContent = ".bf-door{position:absolute;top:24px;right:24px;z-index:2;background:#0d0b0e;color:var(--s-yellow);font-family:var(--f-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;padding:6px 10px;border-radius:6px;border:1px solid var(--s-yellow)}\n.bf-band{margin-top:18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 16px;background:#0d0b0e;color:#fff;border-radius:var(--r);padding:16px 18px}\n.bf-band .bf-t{display:flex;flex-direction:column;gap:2px;min-width:0}\n.bf-band .bf-k{font-family:var(--f-mono);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--s-yellow)}\n.bf-band b{font-family:var(--f-studio);font-weight:800;font-size:clamp(20px,4vw,28px);line-height:1.05}\n.bf-band .bf-cd{font-family:var(--f-mono);font-size:13px;font-variant-numeric:tabular-nums;background:var(--s-yellow);color:#0d0b0e;padding:8px 12px;border-radius:999px;white-space:nowrap;font-weight:500}\n.bf-band button{background:none;border:1px solid rgba(255,255,255,.35);color:#fff;border-radius:999px;padding:8px 14px;font-weight:700;cursor:pointer;font-size:13px}\nbody[data-view=\"tatico\"] .bf-band{border-radius:4px}\nbody[data-view=\"tatico\"] .bf-band b{font-family:var(--f-tatico);text-transform:uppercase}\n.badge-bf{position:absolute;top:8px;right:8px;z-index:1;background:#0d0b0e;color:var(--s-yellow);font-family:var(--f-mono);font-size:10px;letter-spacing:.06em;text-transform:uppercase;padding:3px 7px;border-radius:4px;border:1px solid var(--s-yellow)}\n.price-old{font-weight:500;color:var(--muted);text-decoration:line-through;font-size:.85em;margin-right:6px}\n.chip.bf[aria-pressed=\"false\"]{border-color:var(--s-yellow)}\n.loading{padding:48px 16px;text-align:center;color:var(--muted)}\n@media (max-width:520px){.bf-door{top:16px;right:16px}}\n.bd{margin-top:18px;background:#0e0c16;color:#fff;border-radius:22px;padding:22px 20px;display:flex;flex-direction:column;gap:18px;position:relative;overflow:hidden}\n.bd::before{content:\"\";position:absolute;width:220px;height:220px;border-radius:50%;background:#6c3bf0;right:-90px;top:-110px;pointer-events:none}\n.bd::after{content:none}\n.bd > *{position:relative;z-index:1}\n.bd-top{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:14px 24px}\n.bd-title{font-family:var(--f-studio);font-weight:800;font-size:clamp(34px,8vw,56px);line-height:.92;letter-spacing:-.01em;margin:0}\n.bd-title span{display:block;color:var(--s-yellow)}\n.bd-cd{display:flex;gap:6px}\n.bd-cd div{background:#fff;color:#0e0c16;border-radius:10px;min-width:58px;padding:8px 6px 6px;text-align:center;display:flex;flex-direction:column}\n.bd-cd b{font-family:var(--f-studio);font-weight:800;font-size:26px;line-height:1;font-variant-numeric:tabular-nums}\n.bd-cd small{font-family:var(--f-mono);font-size:9.5px;letter-spacing:.08em;text-transform:uppercase;color:#5c5650;margin-top:3px}\n.bd-until{font-family:var(--f-mono);font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#b9b2d9;margin-top:6px;text-align:right}\n.bd-lead{margin:0;font-size:16px;line-height:1.45;max-width:46ch;color:#e8e5f5}\n.bd-lead b{color:#fff}.bd-lead em{font-style:normal;font-weight:700;color:var(--s-yellow)}\n.bd-k{font-family:var(--f-mono);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#2ee6d6}\n.bd-k span{color:#b9b2d9}\n.bd-tiers{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;align-items:end}\n.bd-tier{display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0}\n.bd-tier > span{font-size:13px;color:#e8e5f5;font-weight:600;white-space:nowrap}\n.bd-tier div{width:100%;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:14px;color:#0e0c16}\n.bd-tier b{font-family:var(--f-studio);font-weight:800;font-size:clamp(24px,5.5vw,38px);line-height:1}\n.bd-tier small{font-family:var(--f-mono);font-size:10px;letter-spacing:.1em;font-weight:500}\n.bd-t1 div{background:#2ee6d6;height:84px}.bd-t2 div{background:#7b3bff;color:#fff;height:104px}.bd-t3 div{background:#ff3e7f;height:124px}.bd-t4 div{background:#ffd23f;height:144px}\n.bd-box{border-radius:14px;padding:12px 14px;display:flex;gap:12px;align-items:center}\n.bd-box svg{flex:0 0 auto}\n.bd-box b{display:block;font-size:15px}\n.bd-box p{margin:2px 0 0;font-size:13px}\n.bd-kit{background:var(--s-yellow);color:#0e0c16}\n.bd-frete{background:#2ee6d6;color:#0e0c16}\n.bd-notes{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.bd-note{border:1px solid #3a3456;border-radius:12px;padding:10px 12px;font-size:12.5px;color:#cfc9ea}\n.bd-note b{display:block;color:#fff;font-size:13px}\n.bd-cta{display:flex;justify-content:center;align-items:center;gap:8px;background:var(--s-yellow);color:#0e0c16;font-weight:800;font-size:15px;border-radius:999px;padding:13px 18px;text-decoration:none}\n.bd-pill{display:inline-block;margin-top:4px;font-family:var(--f-mono);font-size:10.5px;letter-spacing:.04em;background:#0e0c16;color:var(--s-yellow);padding:3px 7px;border-radius:4px;align-self:flex-start}\n.bd-table{display:grid;grid-template-columns:auto 1fr auto;gap:5px 12px;font-size:13px;border-top:1px solid var(--line);padding-top:12px;margin:0}\n.bd-table dt{font-weight:600}.bd-table dd{margin:0;text-align:right;font-variant-numeric:tabular-nums;font-weight:700}\n.bd-table .off{color:var(--muted);font-family:var(--f-mono);font-size:11px}\n@media (max-width:560px){.bd{padding:18px 16px;border-radius:18px}.bd-top{flex-direction:column;align-items:flex-start}.bd-until{text-align:left}.bd-cd div{min-width:52px}.bd-notes{grid-template-columns:1fr}.bd-tier > span{font-size:11.5px}}\n.bd-wrap{display:grid;grid-template-columns:minmax(0,1fr);gap:18px}\n.bd-wrap.has-art{grid-template-columns:minmax(0,320px) minmax(0,1fr);gap:26px;align-items:start}\n.bd-info{display:flex;flex-direction:column;gap:18px;min-width:0}\n.bd-art{display:block;border-radius:16px;overflow:hidden;box-shadow:0 18px 40px -18px rgba(0,0,0,.7);background:#000;position:relative}\n.bd-art img{display:block;width:100%;height:auto;aspect-ratio:9/16;object-fit:cover}\n.bd-art span{position:absolute;left:10px;bottom:10px;font-family:var(--f-mono);font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;background:rgba(14,12,22,.78);color:#fff;padding:5px 9px;border-radius:999px}\n@media (max-width:760px){.bd-wrap.has-art{grid-template-columns:minmax(0,1fr)}.bd-art{order:2;max-width:420px;width:100%;justify-self:center}}\n";
  document.head.appendChild(st);
  const tag = document.querySelector(".door-studio .tag");
  if (tag && !document.getElementById("bfDoor")) tag.insertAdjacentHTML("afterend", '<span class="bf-door" id="bfDoor" hidden></span>');
  const hero = document.getElementById("hero");
  if (hero && !document.getElementById("bfBand")) hero.insertAdjacentHTML("beforebegin", '<div class="bf-band" id="bfBand" hidden></div>');
})();
const IG = "https://instagram.com/atto_studio3D";
const DATA = {
  studio:{nome:"Atto Studio",contatoTexto:"Pedir pelo Instagram",contatoUrl:IG,produtos:[]},
  tatico:{nome:"Atto Tático",contatoTexto:"Pedir pelo Instagram",contatoUrl:IG,produtos:[]}
};
let BLACK = null, carregado = false, erroCarga = false;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt = v => (v == null || v === "") ? "Sob consulta" : Number(v).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const norm = s => (s||"").toString().normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const safeUrl = u => /^https:\/\//i.test(u||"") ? u : "";
const safeImg = u => /^(data:image\/(jpeg|png|webp);base64,|https:\/\/)/i.test(u||"") ? u : "";
const COR = {"branco":"#f4f4f2","preto":"#1c1c1c","vermelho":"#d62b2b","verde":"#2f7d4a","marrom":"#6b4126","bege":"#d9c4a3","dourado":"#d4a933","areia":"#c8b98e","verde oliva":"#5f6b3a","azul":"#2d5fd6","amarelo":"#f2c230","rosa":"#f06ba0","roxo":"#7a4bd6","laranja":"#ff6a13","cinza":"#8a8a8a","prata":"#c0c0c0"};
let view = null, catSel = "Todos", q = "", sort = "rel";
const hojeISO = () => { const d = new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const bfVivo = () => !!(BLACK && BLACK.ativa && (!BLACK.fim || BLACK.fim >= hojeISO()));
const emBlack = p => bfVivo() && p.precoBlack != null && p.price != null && p.precoBlack < p.price;
const FAIXAS = () => (BLACK && Array.isArray(BLACK.faixas) && BLACK.faixas.length) ? BLACK.faixas.map(Number) : null;
const bfLojas = () => (BLACK && Array.isArray(BLACK.lojas) && BLACK.lojas.length) ? BLACK.lojas : ["studio"];
const bdAtiva = loja => bfVivo() && !!FAIXAS() && bfLojas().includes(loja);
const dataCurta = iso => iso ? iso.split("-").reverse().slice(0,2).join("/") : "";
const fimBR = () => BLACK && BLACK.fim ? new Date(BLACK.fim + "T23:59:59-03:00") : null;
const ICO_BAG = '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';
const ICO_TRUCK = '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 6h11v10H2zM13 10h4l3 3v3h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>';
function bdHtml(){
  const f = FAIXAS(), ig = DATA.studio.contatoUrl;
  const rot = ["1 peça","2 peças","3 peças","4+ peças"];
  const tiers = f.slice(0,4).map((v,i) => `<div class="bd-tier bd-t${i+1}"><span>${i===f.length-1&&i<3?(i+1)+"+ peças":rot[i]}</span><div><b>${v}%</b><small>OFF</small></div></div>`).join("");
  const ex = f[2] != null ? `Ex.: 1 letreiro + 1 enfeite + 1 presépio = 3 peças → <b>${f[2]}% off em tudo</b>` : "Junte peças diferentes no mesmo pedido.";
  const arte = BLACK.arte && /^https:\/\//.test(BLACK.arte) ? BLACK.arte : "";
  const info = `<div class="bd-top"><h2 class="bd-title">${esc((BLACK.titulo||"Black December").split(" ")[0])}<span>${esc((BLACK.titulo||"Black December").split(" ").slice(1).join(" ")||"")}</span></h2>
    <div><div class="bd-cd" id="bdCd" aria-live="polite"></div><div class="bd-until">Válido até ${dataCurta(BLACK.fim)}</div></div></div>
    <p class="bd-lead">Quanto <b>mais peças</b> você leva, <em>maior o desconto</em>, e <b>vale misturar produtos!</b></p>
    <div class="bd-k">Desconto progressivo <span>· peças iguais ou diferentes</span></div>
    <div class="bd-tiers">${tiers}</div>
    <div class="bd-box bd-kit">${ICO_BAG}<div><b>Monte seu kit do seu jeito!</b><p>${ex}</p></div></div>
    ${BLACK.entrega ? `<div class="bd-box bd-frete">${ICO_TRUCK}<div><b>+ ${esc(BLACK.entrega.split(" em ")[0])}</b><p>${esc(BLACK.entrega.includes(" em ") ? "em " + BLACK.entrega.split(" em ").slice(1).join(" em ") : "")}</p></div></div>` : ""}
    <div class="bd-notes"><div class="bd-note"><b>Todos os produtos entram</b>O desconto vale para as peças deste catálogo.</div><div class="bd-note"><b>Cores</b>Consulte as disponíveis no direct.</div></div>
    <a class="bd-cta" href="${esc(ig)}" target="_blank" rel="noopener">Chama no direct e garanta o seu! →</a>`;
  return `<div class="bd-wrap${arte ? " has-art" : ""}">${arte ? `<a class="bd-art" href="${esc(arte)}" target="_blank" rel="noopener"><img src="${esc(arte)}" alt="Arte da campanha ${esc(BLACK.titulo || "Black")}: desconto progressivo de ${FAIXAS().join(", ")}% por quantidade de peças" width="720" height="1280"><span>Ver arte em tamanho real</span></a>` : ""}<div class="bd-info">${info}</div></div>`;
}
let cdTimer = null;
function tickCd(){
  const el = document.getElementById("bdCd"), fim = fimBR();
  if (!el || !fim) { clearInterval(cdTimer); return; }
  let ms = fim - new Date();
  if (ms <= 0) { clearInterval(cdTimer); if (view) setView(view); return; }
  const d = Math.floor(ms/864e5), h = Math.floor(ms%864e5/36e5), m = Math.floor(ms%36e5/6e4), sec = Math.floor(ms%6e4/1e3);
  const two = n => String(n).padStart(2,"0");
  el.innerHTML = [[d,"dias"],[two(h),"horas"],[two(m),"min"],[two(sec),"seg"]].map(([v,l]) => `<div><b>${v}</b><small>${l}</small></div>`).join("");
}
const bdPreco = (p, pct) => p.price == null ? null : Math.round(p.price * (100 - pct)) / 100;
const temFx = p => Array.isArray(p.opcoes) && p.opcoes.length > 0;
const minFx = p => Math.min(...p.opcoes.map(o => Number(o.preco)));
const precoEf = p => temFx(p) ? minFx(p) : (emBlack(p) ? p.precoBlack : p.price);
const priceHtml = p => temFx(p) ? `<span class="apd">A partir de</span>${fmt(minFx(p))}` : emBlack(p) ? `<span class="price-old">${fmt(p.price)}</span>${fmt(p.precoBlack)}` : fmt(p.price);
const fxHtml = p => temFx(p) ? `<div class="fx-list"><h4>Valores</h4>${p.opcoes.slice().sort((a,b)=>a.preco-b.preco).map(o => `<div class="fx-it"><span>${esc(o.cond)}</span><i></i><b>${fmt(o.preco)}</b></div>`).join("")}${p.faixaObs ? `<span class="fx-obs">${esc(p.faixaObs)}</span>` : ""}</div>` : "";
function bfFaltam(){
  if (!BLACK || !BLACK.fim) return "";
  const fim = new Date(BLACK.fim + "T23:59:59"), ms = fim - new Date();
  if (ms <= 0) return "";
  const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5);
  return d >= 1 ? `Termina em ${d} dia${d>1?"s":""}` : `Termina em ${h} h`;
}

const ICON = {
 studio:{"Decoração":'<path d="M8 3h8l-1 4c3 2 4 5 3 9-1 3-3 5-6 5s-5-2-6-5c-1-4 0-7 3-9z"/>',"Casa":'<path d="M3 11 12 4l9 7v9H3z"/><path d="M9 20v-6h6v6"/>',"Games":'<path d="M6 8h12a4 4 0 0 1 4 4v1a4 4 0 0 1-7 2l-1-1h-4l-1 1a4 4 0 0 1-7-2v-1a4 4 0 0 1 4-4z"/><path d="M7 11v3M5.5 12.5h3"/>',"Tecnologia":'<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18h2"/>',"Caixas":'<path d="M12 2 21 7v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>',"Natal":'<path d="M12 2l2 3h-4zM12 5l6 8h-3l4 6H5l4-6H6z"/><path d="M12 19v3"/>',"Lembranças":'<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M3 13h18M12 9v12M12 9c-2-5-7-4-5-1M12 9c2-5 7-4 5-1"/>'},
 tatico:{"Pistolas":'<path d="M3 6h17v4H11l-1 2v7H6l1-9H3z"/>',"Fuzis":'<path d="M1 10h16l2-1h4v3h-6l-2 1h-3l-1 4h-3l1-4H6l-2 3H1z"/>',"Acessórios":'<rect x="8" y="3" width="8" height="18" rx="1"/><path d="M8 8h8"/>',"Placas e emblemas":'<path d="M12 2 20 5v6c0 6-4 9-8 11-4-2-8-5-8-11V5z"/>',"Expositores":'<rect x="2" y="4" width="20" height="14" rx="1"/><path d="M6 12h10M16 12v3"/>'}
};
const STUDIO_BG = ["var(--s-pink)","var(--s-yellow)","var(--s-teal)","var(--s-violet)"];

function thumb(p, i){
  const ex = emBlack(p) ? '<span class="badge-bf">Black</span>' : "";
  const img = safeImg(p.foto);
  if (img) return `<div class="thumb">${ex}<img src="${esc(img)}" alt="${esc(p.nome)}" loading="lazy"></div>`;
  const path = (ICON[view]||{})[p.cat] || '<circle cx="12" cy="12" r="8"/>';
  let bg, stroke;
  if (view === "studio"){ bg = STUDIO_BG[i%4]; stroke = (i%4===1) ? "#221a2e" : "#fff"; }
  else { bg = "linear-gradient(160deg,#262b1c,#1a1e13)"; stroke = "#c8b98e"; }
  const tip = view === "tatico" ? '<span style="position:absolute;top:10px;right:10px;width:22px;height:8px;background:var(--t-orange);border-radius:1px"></span>' : "";
  return `<div class="thumb" style="background:${bg}">${ex}${tip}<svg viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${path}</svg><span class="soon">Foto em breve</span></div>`;
}

function catsInUse(C){
  const used = new Set(C.produtos.map(p => p.cat));
  const order = (C.categorias || []).filter(c => used.has(c));
  used.forEach(c => { if (!order.includes(c)) order.push(c); });
  return order;
}

function setView(v){
  view = (v === "studio" || v === "tatico") ? v : null;
  document.body.dataset.view = view || "hub";
  $("#hub").hidden = !!view; $("#cat").hidden = !view; closeModal();
  if (!view){ window.scrollTo(0,0); return; }
  const C = DATA[view]; catSel = "Todos"; q = ""; $("#q").value = ""; sort = "rel"; $("#sort").value = "rel";
  $("#brand").textContent = C.nome;
  const other = view === "studio" ? "tatico" : "studio";
  $("#switch").href = "#" + other; $("#switch").textContent = "Ver " + DATA[other].nome;
  $("#hero").innerHTML = view === "studio"
    ? `<h1>Peças que dão <em>cor</em> à casa</h1><p>Decoração, utilitários e presentes impressos em 3D, com acabamento aveludado. Toque num produto para ver medidas, cores e prazo.</p>`
    : `<h1>Atto <span>Tático</span></h1><p>Réplicas decorativas impressas em 3D para coleção e decoração. Toque num produto para ver medidas, cores e prazo.</p>`;
  $("#extra").innerHTML = view === "tatico" ? `<div class="safety"><span><strong>Réplicas decorativas.</strong> Peças não funcionais, sem mecanismo, sempre com ponta laranja.</span></div>` : "";
  const temBf = C.produtos.some(emBlack);
  const chipsL = [["Todos","Todos"], ...(temBf ? [["__bf","Ofertas Black"]] : []), ...catsInUse(C).map(c => [c,c])];
  $("#chips").innerHTML = chipsL.map(([k,l]) => `<button class="chip${k==="__bf"?" bf":""}" type="button" aria-pressed="${k===catSel}" data-c="${esc(k)}">${esc(l)}</button>`).join("");
  const band = $("#bfBand");
  clearInterval(cdTimer);
  if (bdAtiva(view)) { band.hidden = false; band.className = "bd"; band.innerHTML = bdHtml(); tickCd(); cdTimer = setInterval(tickCd, 1000); }
  else { band.className = "bf-band"; band.hidden = !temBf; }
  if (!bdAtiva(view) && temBf) band.innerHTML = `<div class="bf-t"><span class="bf-k">Black Atto</span><b>${esc(BLACK.titulo || "Ofertas especiais por tempo limitado")}</b></div><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">${bfFaltam() ? `<span class="bf-cd">${bfFaltam()}</span>` : ""}<button type="button" id="bfVer">Ver ofertas</button></div>`;
  render(); window.scrollTo(0,0);
}

function render(){
  const C = DATA[view]; const nq = norm(q);
  let list = C.produtos.map((p,i) => ({...p,_i:i})).filter(p => (catSel==="Todos"||(catSel==="__bf"?emBlack(p):p.cat===catSel)) && (!nq || norm([p.nome,p.cat,p.desc,(p.cores||[]).join(" "),p.material].join(" ")).includes(nq)));
  const pv = p => { const v = precoEf(p); return (v==null||v==="") ? null : Number(v); };
  if (sort==="az") list.sort((a,b) => a.nome.localeCompare(b.nome,"pt-BR"));
  if (sort==="pu") list.sort((a,b) => (pv(a)??1e9) - (pv(b)??1e9));
  if (sort==="pd") list.sort((a,b) => (pv(b)??-1) - (pv(a)??-1));
  $("#grid").innerHTML = list.map(p => `<button class="card" type="button" data-id="${esc(p.id)}">${thumb(p,p._i)}<div class="card-body"><span class="card-cat">${esc(p.cat)}</span><span class="card-name">${esc(p.nome)}</span><span class="card-desc">${esc(p.desc)}</span><span class="card-price">${priceHtml(p)}</span>${bdAtiva(view) && p.price != null && !emBlack(p) ? `<span class="bd-pill">${FAIXAS()[0]}% a ${FAIXAS()[FAIXAS().length-1]}% off na Black</span>` : ""}</div></button>`).join("");
  $("#empty").hidden = list.length > 0;
  if (!carregado) { $("#grid").innerHTML = ""; $("#empty").hidden = false; $("#empty").innerHTML = erroCarga ? "<strong>Não foi possível carregar os produtos</strong>Confira sua internet e recarregue a página." : "<strong>Carregando produtos…</strong>"; $("#count").textContent = ""; return; }
  $("#empty").innerHTML = C.produtos.length ? "<strong>Nenhum produto encontrado</strong>Tente outra palavra ou limpe o filtro de categoria." : "<strong>Produtos chegando em breve</strong>Este catálogo ainda está sendo montado.";
  $("#count").textContent = list.length + (list.length===1 ? " produto" : " produtos");
}

function swatches(cores){
  return (cores||[]).map(c => {
    const dots = c.split("/").map(x => { const col = COR[norm(x.trim())]; return col ? `<i style="background:${col}"></i>` : ""; }).join("");
    return `<span class="sw">${dots}${esc(c)}</span>`;
  }).join("");
}

const prazoTxt = v => { const t = String(v).trim(); return /^\d+$/.test(t) ? t + (t === "1" ? " dia útil" : " dias úteis") : t; };
const fotosDe = p => (p.fotos && p.fotos.length ? p.fotos : (p.foto ? [p.foto] : [])).map(safeImg).filter(Boolean);
let galF = [], galI = 0;
function galHtml(p){
  galF = fotosDe(p); galI = 0;
  const f = galF[0], many = galF.length > 1;
  return `<div class="gal" id="gal"><img class="gal-bg" id="galBg" src="${esc(f)}" alt="" aria-hidden="true">
    <button class="gal-main" type="button" id="galMain" aria-label="Ampliar foto"><img id="galImg" src="${esc(f)}" alt="${esc(p.nome)}"></button>
    <span class="gal-zoom">⤢ Ampliar${many ? ` · <span id="galN">1</span>/${galF.length}` : ""}</span>
    ${many ? `<button class="gal-nav p" type="button" data-gal="-1" aria-label="Foto anterior">‹</button><button class="gal-nav n" type="button" data-gal="1" aria-label="Próxima foto">›</button>
    <div class="gal-ths">${galF.map((u,k) => `<button class="gal-th" type="button" data-gi="${k}" aria-current="${k===0}" aria-label="Foto ${k+1}"><img src="${esc(u)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
  </div>`;
}
function galGo(k){
  if (!galF.length) return; galI = (k + galF.length) % galF.length;
  $("#galImg").src = galF[galI]; $("#galBg").src = galF[galI];
  if ($("#galN")) $("#galN").textContent = galI + 1;
  document.querySelectorAll(".gal-th").forEach((b,j) => b.setAttribute("aria-current", j === galI));
}
function lbOpen(){
  let lb = $("#lb");
  if (!lb){ lb = document.createElement("div"); lb.className = "lb"; lb.id = "lb"; lb.hidden = true; lb.setAttribute("role","dialog"); lb.setAttribute("aria-modal","true"); lb.setAttribute("aria-label","Fotos do produto"); document.body.appendChild(lb);
    lb.addEventListener("click", e => { const nv = e.target.closest("[data-lb]");
      if (e.target.closest("#lbX") || e.target.classList.contains("lb-sl")) return lbClose();
      if (nv) lbGo(lbIdx() + Number(nv.dataset.lb)); });
  }
  const many = galF.length > 1;
  lb.innerHTML = `<div class="lb-top"><span id="lbN">${many ? (galI+1)+" / "+galF.length : ""}</span><button type="button" id="lbX">Fechar ✕</button></div>
    <div class="lb-sc" id="lbSc">${galF.map(u => `<div class="lb-sl"><img src="${esc(u)}" alt=""></div>`).join("")}</div>
    ${many ? `<button class="gal-nav p" type="button" data-lb="-1" aria-label="Foto anterior">‹</button><button class="gal-nav n" type="button" data-lb="1" aria-label="Próxima foto">›</button>` : ""}`;
  lb.hidden = false;
  const sc = $("#lbSc"); sc.scrollLeft = sc.clientWidth * galI;
  sc.addEventListener("scroll", () => { if ($("#lbN") && many) $("#lbN").textContent = (lbIdx()+1) + " / " + galF.length; }, { passive: true });
  $("#lbX").focus();
}
const lbIdx = () => { const sc = $("#lbSc"); return sc ? Math.round(sc.scrollLeft / Math.max(1, sc.clientWidth)) : 0; };
function lbGo(k){ const sc = $("#lbSc"); if (!sc) return; k = Math.max(0, Math.min(galF.length-1, k)); sc.children[k].scrollIntoView({behavior:"smooth", block:"nearest", inline:"center"}); }
function lbClose(){ const lb = $("#lb"); if (!lb || lb.hidden) return; const k = lbIdx(); lb.hidden = true; galGo(k); $("#galMain") && $("#galMain").focus(); }

function openModal(id){
  const C = DATA[view]; const i = C.produtos.findIndex(p => p.id === id); const p = C.produtos[i]; if (!p) return;
  const url = safeUrl(C.contatoUrl);
  $("#sheet").innerHTML = `${fotosDe(p).length ? galHtml(p) : thumb(p,i)}<div class="sheet-body">
    <button class="sheet-close" type="button" id="mclose">Fechar ✕</button>
    <span class="card-cat">${esc(p.cat)}</span>
    <h3 id="m-title">${esc(p.nome)}</h3>
    <span class="price">${priceHtml(p)}</span>${emBlack(p) && BLACK.fim ? `<span class="card-cat">Preço da Black até ${BLACK.fim.split("-").reverse().slice(0,2).join("/")}</span>` : ""}
    ${bdAtiva(view) && p.price != null && !emBlack(p) ? `<dl class="bd-table">${FAIXAS().slice(0,4).map((v,k,a) => `<dt>${k===a.length-1 ? (k+1)+" ou mais peças" : (k+1)+(k?" peças":" peça")}</dt><span class="off">${v}% off</span><dd>${fmt(bdPreco(p,v))} cada</dd>`).join("")}</dl><span class="card-cat">Desconto da ${esc(BLACK.titulo||"Black")} até ${dataCurta(BLACK.fim)}. Vale misturar produtos.</span>` : ""}
    ${fxHtml(p)}
    <p style="margin:0;white-space:pre-line">${esc(p.desc)}</p>
    <dl class="specs">
      ${p.med ? `<dt>Medidas</dt><dd>${esc(p.med)}</dd>` : ""}
      ${p.material ? `<dt>Material</dt><dd>${esc(p.material)}</dd>` : ""}
      ${(p.cores||[]).length ? `<dt>Cores</dt><dd><div class="swatches">${swatches(p.cores)}</div></dd>` : ""}
      ${p.prazo ? `<dt>Prazo</dt><dd>${esc(prazoTxt(p.prazo))}</dd>` : ""}
    </dl>
    ${url ? `<div class="cta"><a href="${esc(url)}" target="_blank" rel="noopener">${esc(C.contatoTexto||"Fazer pedido")} →</a><small>Mande o nome do produto e a cor que você quer.</small></div>` : ""}
  </div>`;
  $("#modal").hidden = false; document.body.style.overflow = "hidden"; $("#mclose").focus();
}
function closeModal(){ const lb = $("#lb"); if (lb) lb.hidden = true; $("#modal").hidden = true; document.body.style.overflow = ""; }

$("#chips").addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return; catSel = b.dataset.c; document.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", x===b)); render(); });
$("#bfBand").addEventListener("click", e => { if (e.target.id !== "bfVer") return; catSel = "__bf"; document.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", x.dataset.c==="__bf")); render(); $("#grid").scrollIntoView({behavior:"smooth", block:"start"}); });
$("#q").addEventListener("input", e => { q = e.target.value; render(); });
$("#sort").addEventListener("change", e => { sort = e.target.value; render(); });
$("#grid").addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openModal(c.dataset.id); });
$("#modal").addEventListener("click", e => {
  if (e.target.id==="modal" || e.target.id==="mclose") return closeModal();
  if (e.target.closest("#galMain")) return lbOpen();
  const nv = e.target.closest("[data-gal]"); if (nv) return galGo(galI + Number(nv.dataset.gal));
  const th = e.target.closest("[data-gi]"); if (th) galGo(Number(th.dataset.gi));
});
document.addEventListener("keydown", e => {
  const lb = $("#lb");
  if (lb && !lb.hidden){ if (e.key==="Escape") lbClose(); else if (e.key==="ArrowRight") lbGo(lbIdx()+1); else if (e.key==="ArrowLeft") lbGo(lbIdx()-1); return; }
  if ($("#modal").hidden) return;
  if (e.key==="Escape") closeModal();
  else if (galF.length > 1 && e.key==="ArrowRight") galGo(galI+1);
  else if (galF.length > 1 && e.key==="ArrowLeft") galGo(galI-1);
});
$("#back").addEventListener("click", () => { location.hash = ""; setView(null); });
window.addEventListener("hashchange", () => setView(location.hash.slice(1)));
setView(location.hash.slice(1));

/* ---------- produtos vindos da Supabase ---------- */
async function sbGet(path){
  const r = await fetch(window.ATTO_SB.url + "/rest/v1/" + path, { headers: { apikey: window.ATTO_SB.key, Authorization: "Bearer " + window.ATTO_SB.key } });
  if (!r.ok) throw new Error(r.status);
  return r.json();
}
(async () => {
  try {
    const [prods, cfg] = await Promise.all([
      sbGet("rpc/catalogo_produtos"),
      sbGet("rpc/catalogo_black").catch(() => null)
    ]);
    BLACK = cfg && typeof cfg === "object" ? cfg : null;
    prods.forEach(r => {
      const k = r.catalogo === "tatico" ? "tatico" : "studio";
      DATA[k].produtos.push({ id: r.id, nome: r.nome || "", cat: r.categoria || "Outros", price: r.preco, precoBlack: r.preco_black,
        desc: r.descricao || "", med: r.medidas || "", material: r.material || "", cores: Array.isArray(r.cores) ? r.cores : [], prazo: r.prazo || "", foto: r.foto || "", fotos: Array.isArray(r.fotos) ? r.fotos : [],
        opcoes: Array.isArray(r.opcoes) ? r.opcoes.filter(o => o && o.cond && o.preco != null) : [], faixaObs: r.faixa_obs || "" });
    });
    carregado = true;
  } catch (e) { erroCarga = true; }
  const door = $("#bfDoor");
  if (bdAtiva("studio")) { door.hidden = false; door.textContent = (BLACK.titulo || "Black") + (BLACK.fim ? " · até " + dataCurta(BLACK.fim) : ""); }
  else if (DATA.studio.produtos.some(emBlack)) { door.hidden = false; door.textContent = BLACK.fim ? "Black até " + dataCurta(BLACK.fim) : "Black Atto"; }
  if (view) setView(view);
})();
