(()=>{
const css=`#mtombol{position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);right:10px;z-index:20;width:48px;height:48px;padding:0;font-size:1.4rem;border:1px solid var(--edge);background:var(--ink);color:var(--bg)}
#mpanel{position:fixed;top:calc(env(safe-area-inset-top,0px) + 66px);right:10px;z-index:20;display:grid;gap:6px;transform-origin:top right;transition:transform .5s cubic-bezier(.3,1.9,.5,1),opacity .2s,visibility .2s}
#mpanel:not(.buka){transform:scale(.3);opacity:0;visibility:hidden}
#mpanel a,#mpanel button{justify-self:end;padding:10px 18px;border-radius:999px;border:1px solid var(--edge);background:var(--bg);color:var(--ink);text-decoration:none}
.tab[hidden]{display:none}.tab{animation:pantul .6s cubic-bezier(.3,1.8,.5,1)}#chat,#bantuan{padding:56px 0}#chat textarea{width:100%;font:inherit;padding:12px;border-radius:16px;background:transparent;color:inherit;border:1px solid var(--line)}
#chat .pilih{max-height:140px;overflow:auto}#chat label{display:inline-block;margin:4px 12px 4px 0}#chat article{border:1px solid var(--line);border-radius:16px;padding:12px;margin-top:12px;overflow-x:auto;white-space:pre-wrap}#chat article table{white-space:normal;font-size:.85rem}#chat article td{display:table-cell;border:1px solid var(--line);padding:6px}#chat article tr{display:table-row}`;
const buat=(t,p,isi)=>{const e=document.createElement(t);if(isi)e.textContent=isi;p.append(e);return e};
buat("style",document.head,css);
const tb=buat("button",document.body,"☰"),panel=buat("div",document.body),wadah=document.querySelector(".w"),beranda=document.querySelector("header"),jadwal=buat("div",wadah),chat=buat("div",wadah),bantuan=buat("div",wadah);
["#liga","#hari","#angka"].forEach(q=>jadwal.append(document.querySelector(q)));jadwal.append(document.querySelector("#isi").closest("section"));
jadwal.style.paddingTop="70px";bantuan.id="bantuan";const tab={beranda,jadwal,chat,bantuan};Object.values(tab).forEach(e=>e.classList.add("tab"));
const buka=()=>{const n=tab[location.hash.slice(1)]?location.hash.slice(1):"beranda";Object.entries(tab).forEach(([k,e])=>e.hidden=k!=n);scrollTo(0,0)};addEventListener("hashchange",buka);
tb.id="mtombol";panel.id="mpanel";chat.id="chat";tb.setAttribute("aria-label","Menu");
const toggle=b=>{panel.classList.toggle("buka",b);tb.setAttribute("aria-expanded",panel.classList.contains("buka"))};tb.onclick=()=>toggle();
const item=(n,aksi)=>{buat("button",panel,n).onclick=()=>{toggle(false);aksi()}};
[["Beranda","beranda"],["Jadwal & prediksi","jadwal"],["Chat AI","chat"],["Bantuan","bantuan"]].forEach(([n,h])=>item(n,()=>location.hash=h));
buat("h2",bantuan,"Bantuan");buat("p",bantuan,"Ada kendala atau pertanyaan? Hubungi customer service lewat WhatsApp.");const wa=buat("a",bantuan,"Buka WhatsApp");wa.href=SITUS.cs;wa.target="_blank";wa.rel="noopener";wa.style.color="inherit";buka();
buat("h2",chat,"Tanya soal bola");
const pilih=buat("div",chat);pilih.className="pilih";const input=buat("textarea",chat),kirim=buat("button",chat,"Kirim ke model terpilih"),hasil=buat("div",chat);
input.rows=4;input.maxLength=4000;input.placeholder="Contoh: analisis Belanda vs Jepang. Tempel data FotMob di sini biar akurat.";kirim.setAttribute("aria-pressed","true");
// satu model per baris ini tercentang otomatis; kata pertama yang cocok dipakai
const utama=ids=>[["deepseek.*4[.-]1.*flash","deepseek"],["gemini.*hydrogen"],["luna.*6(?![.\\d])","6-luna"],["sol.*6[.-]1","6[.-]1.*sol"],["grok"],["qwen"],["opus.*5[.-]5"]].map(pola=>{for(const p of pola){const x=ids.filter(i=>new RegExp(p,"i").test(i)).sort((a,b)=>a.length-b.length)[0];if(x)return x}}).filter(Boolean);
fetch("/api/chat").then(r=>r.json()).then(m=>{if(!m.length)throw 0;const bawaan=utama(m);m.forEach(n=>{const l=buat("label",pilih),c=buat("input",l);c.type="checkbox";c.value=n;c.checked=bawaan.includes(n);l.append(" "+n)})}).catch(()=>pilih.textContent="Daftar model belum bisa dimuat. Cek BW_API_KEY di Vercel.");
// ubah tabel markdown jadi tabel asli, teks lain tetap teks
const tampil=(el,teks)=>{el.textContent="";let tabel=null;teks.split("\n").forEach(b=>{if(/^\s*\|/.test(b)){if(/^[\s|:-]+$/.test(b))return;tabel=tabel||buat("table",el);const tr=buat("tr",tabel);b.trim().replace(/^\||\|$/g,"").split("|").forEach(s=>buat("td",tr,s.replace(/\*\*/g,"").trim()))}else{tabel=null;el.append(b.replace(/\*\*/g,"")+"\n")}})};
kirim.onclick=async()=>{const model=[...pilih.querySelectorAll(":checked")].map(c=>c.value),pesan=input.value.trim();
 if(!pesan||!model.length||model.length>7){hasil.textContent="Tulis pertanyaan dan pilih 1 sampai 7 model.";return}
 hasil.textContent="";kirim.disabled=true;
 const kirimApi=b=>fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});
 const info=buat("p",hasil,"Mencari data di internet…");let temuan=[];
 try{temuan=await(await kirimApi({perluCari:true,pesan})).json()}catch(e){}
 info.textContent=temuan.length?"Sumber: ":"Data internet tidak ditemukan.";temuan.forEach(t=>{const a=buat("a",info,new URL(t.url).hostname+" ");a.href=t.url;a.target="_blank";a.rel="noopener";a.style.color="inherit"});
 const data=temuan.map(t=>t.url+"\n"+t.isi).join("\n\n");
 await Promise.all(model.map(async m=>{const a=buat("article",hasil);buat("b",a,m);const isi=buat("div",a,"Menunggu jawaban…");
  try{const r=await kirimApi({model:m,pesan,data});const j=await r.json().catch(()=>({error:"server membalas kode "+r.status}));if(!r.ok)throw new Error(j.error);tampil(isi,j.jawaban)}catch(e){isi.textContent="Gagal: "+(e.message||"server tidak merespons")}}));
 kirim.disabled=false};
})();
