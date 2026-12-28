(()=>{
const css=`#mtombol{position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);right:10px;z-index:20;width:48px;height:48px;padding:0;font-size:1.4rem;border:1px solid var(--edge);background:var(--ink);color:var(--bg)}
#mpanel{position:fixed;top:calc(env(safe-area-inset-top,0px) + 66px);right:10px;z-index:20;display:grid;gap:6px;transform-origin:top right;transition:transform .5s cubic-bezier(.3,1.9,.5,1),opacity .2s,visibility .2s}
#mpanel:not(.buka){transform:scale(.3);opacity:0;visibility:hidden}
#mpanel a,#mpanel button{justify-self:end;padding:10px 18px;border-radius:999px;border:1px solid var(--edge);background:var(--bg);color:var(--ink);text-decoration:none}
#chat{width:min(720px,100%);height:100%;max-height:100%;margin:auto;border:0;padding:16px;background:var(--bg);color:var(--ink);overflow:auto}
#chat[open]{animation:pantul .6s cubic-bezier(.3,1.8,.5,1)}#chat textarea{width:100%;font:inherit;padding:12px;border-radius:16px;background:transparent;color:inherit;border:1px solid var(--line)}
#chat .pilih{max-height:140px;overflow:auto}#chat label{display:inline-block;margin:4px 12px 4px 0}#chat article{border:1px solid var(--line);border-radius:16px;padding:12px;margin-top:12px;overflow-x:auto;white-space:pre-wrap}#chat article table{white-space:normal;font-size:.85rem}#chat article td{display:table-cell;border:1px solid var(--line);padding:6px}#chat article tr{display:table-row}`;
const buat=(t,p,isi)=>{const e=document.createElement(t);if(isi)e.textContent=isi;p.append(e);return e};
buat("style",document.head,css);
const tb=buat("button",document.body,"☰"),panel=buat("div",document.body),chat=buat("dialog",document.body);
tb.id="mtombol";panel.id="mpanel";chat.id="chat";tb.setAttribute("aria-label","Menu");
const toggle=b=>{panel.classList.toggle("buka",b);tb.setAttribute("aria-expanded",panel.classList.contains("buka"))};tb.onclick=()=>toggle();
const item=(n,aksi)=>{buat("button",panel,n).onclick=()=>{toggle(false);aksi()}};
item("Beranda",()=>scrollTo({top:0,behavior:"smooth"}));
item("Jadwal & prediksi",()=>document.getElementById("liga").scrollIntoView({behavior:"smooth"}));
item("Chat AI",()=>chat.showModal());
item("Customer service",()=>open(SITUS.cs,"_blank","noopener"));
buat("button",chat,"Tutup").onclick=()=>chat.close();
buat("h2",chat,"Tanya soal bola");
const pilih=buat("div",chat);pilih.className="pilih";const input=buat("textarea",chat),kirim=buat("button",chat,"Kirim ke model terpilih"),hasil=buat("div",chat);
input.rows=4;input.maxLength=4000;input.placeholder="Contoh: analisis Belanda vs Jepang. Tempel data FotMob di sini biar akurat.";kirim.setAttribute("aria-pressed","true");
fetch("/api/chat").then(r=>r.json()).then(m=>{if(!m.length)throw 0;m.forEach((n,i)=>{const l=buat("label",pilih),c=buat("input",l);c.type="checkbox";c.value=n;c.checked=i<3;l.append(" "+n)})}).catch(()=>pilih.textContent="Daftar model belum bisa dimuat. Cek BW_API_KEY di Vercel.");
// ubah tabel markdown jadi tabel asli, teks lain tetap teks
const tampil=(el,teks)=>{el.textContent="";let tabel=null;teks.split("\n").forEach(b=>{if(/^\s*\|/.test(b)){if(/^[\s|:-]+$/.test(b))return;tabel=tabel||buat("table",el);const tr=buat("tr",tabel);b.trim().replace(/^\||\|$/g,"").split("|").forEach(s=>buat("td",tr,s.replace(/\*\*/g,"").trim()))}else{tabel=null;el.append(b.replace(/\*\*/g,"")+"\n")}})};
kirim.onclick=async()=>{const model=[...pilih.querySelectorAll(":checked")].map(c=>c.value),pesan=input.value.trim();
 if(!pesan||!model.length||model.length>4){hasil.textContent="Tulis pertanyaan dan pilih 1 sampai 4 model.";return}
 hasil.textContent="";kirim.disabled=true;
 const kirimApi=b=>fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});
 const info=buat("p",hasil,"Mencari data di internet…");let temuan=[];
 try{temuan=await(await kirimApi({perluCari:true,pesan})).json()}catch(e){}
 info.textContent=temuan.length?"Sumber: ":"Data internet tidak ditemukan.";temuan.forEach(t=>{const a=buat("a",info,new URL(t.url).hostname+" ");a.href=t.url;a.target="_blank";a.rel="noopener";a.style.color="inherit"});
 const data=temuan.map(t=>t.url+"\n"+t.isi).join("\n\n");
 await Promise.all(model.map(async m=>{const a=buat("article",hasil);buat("b",a,m);const isi=buat("div",a,"Menunggu jawaban…");
  try{const r=await kirimApi({model:m,pesan,data});const j=await r.json();if(!r.ok)throw 0;tampil(isi,j.jawaban)}catch(e){isi.textContent="Model ini gagal menjawab."}}));
 kirim.disabled=false};
})();
