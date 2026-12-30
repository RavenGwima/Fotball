(() => {
  const css = `
#mtombol{position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);right:10px;z-index:20;width:48px;height:48px;padding:0;font-size:1.4rem;border:1px solid var(--edge);background:var(--ink);color:var(--bg)}
#mpanel{position:fixed;top:calc(env(safe-area-inset-top,0px) + 66px);right:10px;z-index:20;display:grid;gap:6px;transform-origin:top right;transition:transform .5s cubic-bezier(.3,1.9,.5,1),opacity .2s,visibility .2s}
#mpanel:not(.buka){transform:scale(.3);opacity:0;visibility:hidden}
#mpanel a,#mpanel button{justify-self:end;padding:10px 18px;border-radius:999px;border:1px solid var(--edge);background:var(--bg);color:var(--ink);text-decoration:none}
.tab[hidden]{display:none}.tab{animation:pantul .6s cubic-bezier(.3,1.8,.5,1)}
#bantuan{padding:56px 0}

/* UI CHAT AI MODERN (ALA GPT / GEMINI) */
#chat{display:flex;flex-direction:column;min-height:calc(100dvh - 40px);padding:52px 0 12px}
#chat[hidden]{display:none}
.chat-area{flex:1;display:flex;flex-direction:column;gap:16px;padding-bottom:24px}
.lion-hero{margin:auto;text-align:center;padding:32px 16px;display:flex;flex-direction:column;align-items:center;gap:14px;animation:pantul .6s ease}
.lion-hero[hidden]{display:none}

/* MASKOT SINGA PUTIH TRANSPARAN */
.lion-hero img{
  width:136px;
  height:136px;
  object-fit:contain;
  filter:brightness(0) invert(1) opacity(.35);
  mix-blend-mode:screen;
  pointer-events:none;
  user-select:none;
}
@media(prefers-color-scheme:light){
  :root:not([data-theme=dark]) .lion-hero img{
    filter:brightness(0) opacity(.22);
    mix-blend-mode:multiply;
  }
}
:root[data-theme=light] .lion-hero img{
  filter:brightness(0) opacity(.22);
  mix-blend-mode:multiply;
}

.lion-hero h2{font-size:clamp(1.75rem,5vw,2.5rem);letter-spacing:-.03em;font-weight:700}
.lion-hero p{color:var(--mut);font-size:.95rem;max-width:42ch}

.msg-user{align-self:flex-end;max-width:82%;background:var(--ink);color:var(--bg);padding:12px 16px;border-radius:20px 20px 4px 20px;white-space:pre-wrap;word-break:break-word}
.msg-user img{display:block;max-width:220px;max-height:220px;border-radius:12px;margin-bottom:8px;object-fit:cover}
.msg-sumber{font-size:.82rem;color:var(--mut);display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.msg-sumber summary{cursor:pointer;color:var(--ink);font-weight:700}
.msg-sumber-list{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.msg-sumber-list a{color:var(--ink);text-decoration:underline;font-size:.8rem}
.msg-ai-grid{display:grid;gap:12px}

/* KARTU JAWABAN AI & FITUR MINIMIZE */
.msg-ai{background:var(--glass);border:1px solid var(--edge);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-radius:20px;padding:16px;overflow-x:auto;transition:padding .25s ease}
.msg-ai.minimized{padding:11px 16px}
.msg-ai-head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:700;font-size:.9rem;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid var(--line);cursor:pointer;user-select:none}
.msg-ai.minimized .msg-ai-head{margin-bottom:0;padding-bottom:0;border-bottom:0}
.msg-ai-title{display:flex;align-items:center;gap:8px}
.msg-ai-status{font-weight:400;font-size:.78rem;color:var(--mut)}
.min-btn{width:28px;height:28px;padding:0;border-radius:50%;border:1px solid var(--line);background:transparent;display:inline-flex;align-items:center;justify-content:center;font-size:1rem;line-height:1;flex-shrink:0}
.msg-ai-body{white-space:pre-wrap;line-height:1.6}
.msg-ai.minimized .msg-ai-body{display:none}
.msg-ai-body table{width:100%;border-collapse:collapse;margin:10px 0;white-space:normal;font-size:.85rem}
.msg-ai-body td{display:table-cell;border:1px solid var(--line);padding:8px}
.msg-ai-body tr{display:table-row}

/* KOTAK INPUT TERPADU */
.composer-wrap{position:sticky;bottom:12px;z-index:8;margin-top:auto}
.composer{background:var(--glass);border:1px solid var(--edge);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);border-radius:26px;padding:10px 14px;box-shadow:0 10px 30px rgba(0,0,0,.08);position:relative}
.img-preview{position:relative;display:inline-block;margin-bottom:8px}
.img-preview[hidden]{display:none}
.img-preview img{height:68px;width:68px;object-fit:cover;border-radius:14px;border:1px solid var(--line)}
.img-preview button{position:absolute;top:-6px;right:-6px;width:22px;height:22px;padding:0;border-radius:50%;background:var(--ink);color:var(--bg);font-size:.8rem;line-height:1}
.composer textarea{width:100%;border:0;background:transparent;color:inherit;font:inherit;resize:none;outline:none;max-height:160px;padding:4px 2px}
.composer-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px;padding-top:6px;border-top:1px solid var(--line)}
.composer-left{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.icon-btn{width:36px;height:36px;padding:0;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--line);background:transparent}
.model-trigger{font-size:.85rem;padding:6px 12px;border-radius:999px;border:1px solid var(--line);background:transparent;display:inline-flex;align-items:center;gap:6px}
.send-btn{width:38px;height:38px;padding:0;border-radius:50%;background:var(--ink);color:var(--bg);display:inline-flex;align-items:center;justify-content:center;font-weight:700}
.send-btn:disabled{opacity:.4;cursor:not-allowed}

/* DROPDOWN MODEL DI DALAM KOLOM CHAT */
.model-menu{position:absolute;bottom:calc(100% + 8px);left:12px;width:min(320px,calc(100vw - 48px));max-height:260px;overflow-y:auto;background:var(--bg);border:1px solid var(--edge);border-radius:20px;padding:10px;box-shadow:0 14px 36px rgba(0,0,0,.22);z-index:15;display:grid;gap:4px}
.model-menu[hidden]{display:none}
.model-menu label{display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:12px;font-size:.88rem;cursor:pointer}
.model-menu label:hover{background:var(--glass)}
`;

  const buat = (t, p, isi) => {
    const e = document.createElement(t);
    if (isi) e.textContent = isi;
    p.append(e);
    return e;
  };

  buat("style", document.head, css);

  const tb = buat("button", document.body, "☰");
  const panel = buat("div", document.body);
  const wadah = document.querySelector(".w");
  const beranda = document.querySelector("header");
  const jadwal = buat("div", wadah);
  const chat = buat("div", wadah);
  const bantuan = buat("div", wadah);

  ["#liga", "#hari", "#angka"].forEach(q => jadwal.append(document.querySelector(q)));
  jadwal.append(document.querySelector("#isi").closest("section"));
  jadwal.style.paddingTop = "70px";
  bantuan.id = "bantuan";

  const tab = { beranda, jadwal, chat, bantuan };
  Object.values(tab).forEach(e => e.classList.add("tab"));

  const buka = () => {
    const n = tab[location.hash.slice(1)] ? location.hash.slice(1) : "beranda";
    Object.entries(tab).forEach(([k, e]) => (e.hidden = k != n));
    scrollTo(0, 0);
  };
  addEventListener("hashchange", buka);

  tb.id = "mtombol";
  panel.id = "mpanel";
  chat.id = "chat";
  tb.setAttribute("aria-label", "Menu");

  const toggle = b => {
    panel.classList.toggle("buka", b);
    tb.setAttribute("aria-expanded", panel.classList.contains("buka"));
  };
  tb.onclick = () => toggle();

  const item = (n, aksi) => {
    buat("button", panel, n).onclick = () => {
      toggle(false);
      aksi();
    };
  };
  [["Beranda", "beranda"], ["Jadwal & prediksi", "jadwal"], ["Chat AI", "chat"], ["Bantuan", "bantuan"]].forEach(([n, h]) =>
    item(n, () => (location.hash = h))
  );

  buat("h2", bantuan, "Bantuan");
  buat("p", bantuan, "Ada kendala atau pertanyaan? Hubungi customer service lewat WhatsApp.");
  const wa = buat("a", bantuan, "Buka WhatsApp");
  wa.href = SITUS.cs;
  wa.target = "_blank";
  wa.rel = "noopener";
  wa.style.color = "inherit";
  buka();

  // === STRUKTUR UI CHAT AI ===
  const chatArea = buat("div", chat);
  chatArea.className = "chat-area";

  // Empty State Tengah dengan Maskot Singa Putih Transparan & LION IS HERE
  const hero = buat("div", chatArea);
  hero.className = "lion-hero";
  const heroImg = buat("img", hero);
  heroImg.src = "badan.png";
  heroImg.alt = "Lion Mascot";
  buat("h2", hero, "LION IS HERE");
  buat("p", hero, "Tanyakan analisis pertandingan, peluang menang, atau unggah gambar statistik dan line-up untuk dibedah.");

  const wrap = buat("div", chat);
  wrap.className = "composer-wrap";
  const composer = buat("div", wrap);
  composer.className = "composer";

  // Menu pilih model (popover di dalam kolom chat)
  const modelMenu = buat("div", composer);
  modelMenu.className = "model-menu";
  modelMenu.hidden = true;
  modelMenu.textContent = "Memuat model...";

  // Preview gambar lampiran
  const imgPrev = buat("div", composer);
  imgPrev.className = "img-preview";
  imgPrev.hidden = true;
  const imgTag = buat("img", imgPrev);
  const imgHapus = buat("button", imgPrev, "×");
  imgHapus.type = "button";
  imgHapus.title = "Hapus gambar";

  const fileInput = buat("input", composer);
  fileInput.type = "file";
  fileInput.accept = "image/*";
  fileInput.hidden = true;

  let gambarBase64 = "";
  imgHapus.onclick = () => {
    gambarBase64 = "";
    fileInput.value = "";
    imgPrev.hidden = true;
  };

  fileInput.onchange = () => {
    const f = fileInput.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const im = new Image();
      im.onload = () => {
        const max = 1024;
        let w = im.width, h = im.height;
        if (w > max || h > max) {
          if (w > h) { h = Math.round(h * max / w); w = max; }
          else { w = Math.round(w * max / h); h = max; }
        }
        const cv = document.createElement("canvas");
        cv.width = w; cv.height = h;
        cv.getContext("2d").drawImage(im, 0, 0, w, h);
        gambarBase64 = cv.toDataURL("image/jpeg", 0.82);
        imgTag.src = gambarBase64;
        imgPrev.hidden = false;
      };
      im.src = ev.target.result;
    };
    reader.readAsDataURL(f);
  };

  const input = buat("textarea", composer);
  input.rows = 2;
  input.maxLength = 4000;
  input.placeholder = "Tanya soal bola atau tempel data / gambar...";

  input.oninput = () => {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 160) + "px";
  };

  const bar = buat("div", composer);
  bar.className = "composer-bar";
  const left = buat("div", bar);
  left.className = "composer-left";

  const btnGambar = buat("button", left, "🖼️");
  btnGambar.type = "button";
  btnGambar.className = "icon-btn";
  btnGambar.title = "Unggah gambar";
  btnGambar.onclick = () => fileInput.click();

  const btnModel = buat("button", left, "Pilih Model ▾");
  btnModel.type = "button";
  btnModel.className = "model-trigger";
  btnModel.onclick = e => {
    e.stopPropagation();
    modelMenu.hidden = !modelMenu.hidden;
  };
  document.addEventListener("click", e => {
    if (!modelMenu.contains(e.target) && e.target !== btnModel) modelMenu.hidden = true;
  });

  const kirim = buat("button", bar, "↑");
  kirim.type = "button";
  kirim.className = "send-btn";
  kirim.title = "Kirim";

  const perbaruiLabelModel = () => {
    const aktif = [...modelMenu.querySelectorAll(":checked")].map(c => c.value);
    if (!aktif.length) btnModel.textContent = "Pilih Model (0) ▾";
    else if (aktif.length === 1) btnModel.textContent = `${aktif[0]} ▾`;
    else btnModel.textContent = `${aktif[0]} +${aktif.length - 1} model ▾`;
  };

  const utama = ids =>
    [["deepseek.*4[.-]1.*flash", "deepseek"], ["gemini.*hydrogen"], ["luna.*6(?![.\\d])", "6-luna"], ["sol.*6[.-]1", "6[.-]1.*sol"], ["grok"], ["qwen"], ["opus.*5[.-]5"]]
      .map(pola => {
        for (const p of pola) {
          const x = ids.filter(i => new RegExp(p, "i").test(i)).sort((a, b) => a.length - b.length)[0];
          if (x) return x;
        }
      })
      .filter(Boolean);

  fetch("/api/chat")
    .then(r => r.json())
    .then(m => {
      if (!m.length) throw 0;
      modelMenu.textContent = "";
      const bawaan = utama(m);
      m.forEach(n => {
        const l = buat("label", modelMenu);
        const c = buat("input", l);
        c.type = "checkbox";
        c.value = n;
        c.checked = bawaan.includes(n);
        c.onchange = perbaruiLabelModel;
        l.append(" " + n);
      });
      perbaruiLabelModel();
    })
    .catch(() => {
      modelMenu.textContent = "Daftar model gagal dimuat. Cek BW_API_KEY.";
      btnModel.textContent = "Model Error ▾";
    });

  const tampil = (el, teks) => {
    el.textContent = "";
    let tabel = null;
    teks.split("\n").forEach(b => {
      if (/^\s*\|/.test(b)) {
        if (/^[\s|:-]+$/.test(b)) return;
        tabel = tabel || buat("table", el);
        const tr = buat("tr", tabel);
        b.trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .forEach(s => buat("td", tr, s.replace(/\*\*/g, "").trim()));
      } else {
        tabel = null;
        el.append(b.replace(/\*\*/g, "") + "\n");
      }
    });
  };

  const prosesKirim = async () => {
    const model = [...modelMenu.querySelectorAll(":checked")].map(c => c.value);
    const pesan = input.value.trim();
    const lampiranGambar = gambarBase64;

    if ((!pesan && !lampiranGambar) || !model.length || model.length > 7) {
      alert("Tulis pertanyaan atau unggah gambar, lalu pilih 1 sampai 7 model.");
      return;
    }

    hero.hidden = true;
    modelMenu.hidden = true;
    kirim.disabled = true;

    const bubbleUser = buat("div", chatArea);
    bubbleUser.className = "msg-user";
    if (lampiranGambar) {
      const uImg = buat("img", bubbleUser);
      uImg.src = lampiranGambar;
    }
    if (pesan) bubbleUser.append(document.createTextNode(pesan));

    input.value = "";
    input.style.height = "auto";
    imgHapus.click();
    scrollTo(0, document.body.scrollHeight);

    const kirimApi = b =>
      fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(b)
      });

    const info = buat("div", chatArea, "Mengumpulkan 30+ sumber data pertandingan di internet…");
    info.className = "msg-sumber";
    let temuan = [];
    if (pesan) {
      try {
        temuan = await (await kirimApi({ perluCari: true, pesan })).json();
      } catch (e) {}
    }

    info.textContent = "";
    if (temuan.length) {
      const det = buat("details", info);
      buat("summary", det, `📚 ${temuan.length} sumber data ditemukan (klik untuk lihat daftar)`);
      const listS = buat("div", det);
      listS.className = "msg-sumber-list";
      temuan.forEach((t, idx) => {
        const a = buat("a", listS, `[${idx + 1}] ${new URL(t.url).hostname}`);
        a.href = t.url;
        a.target = "_blank";
        a.rel = "noopener";
      });
    }

    const data = temuan.map((t, idx) => `[Sumber ${idx + 1}] ${t.url}\n${t.isi}`).join("\n\n");
    const gridAi = buat("div", chatArea);
    gridAi.className = "msg-ai-grid";

    await Promise.all(
      model.map(async m => {
        const card = buat("article", gridAi);
        card.className = "msg-ai";

        // Header kartu AI dengan tombol Minimize/Expand
        const head = buat("div", card);
        head.className = "msg-ai-head";

        const titleWrap = buat("div", head);
        titleWrap.className = "msg-ai-title";
        buat("span", titleWrap, "🦁 " + m);
        const statusLabel = buat("span", titleWrap, "");
        statusLabel.className = "msg-ai-status";

        const minBtn = buat("button", head, "−");
        minBtn.type = "button";
        minBtn.className = "min-btn";
        minBtn.title = "Minimize / Perluas jawaban";
        minBtn.setAttribute("aria-expanded", "true");

        const toggleMinimize = () => {
          const isMin = card.classList.toggle("minimized");
          minBtn.textContent = isMin ? "+" : "−";
          minBtn.setAttribute("aria-expanded", String(!isMin));
          statusLabel.textContent = isMin ? "(disembunyikan — klik untuk buka)" : "";
        };

        head.onclick = toggleMinimize;

        const isi = buat("div", card, "Menunggu jawaban…");
        isi.className = "msg-ai-body";

        try {
          const r = await kirimApi({ model: m, pesan, gambar: lampiranGambar, data });
          if (!r.ok) {
            const j = await r.json().catch(() => ({ error: "Server membalas kode " + r.status }));
            throw new Error(j.error);
          }
          const baca = r.body.getReader();
          const dek = new TextDecoder();
          let teks = "";
          for (;;) {
            const { value, done } = await baca.read();
            if (done) break;
            teks += dek.decode(value, { stream: true });
            tampil(isi, teks + "▍");
          }
          tampil(isi, teks);
        } catch (e) {
          isi.textContent = "Gagal: " + (e.message || "server tidak merespons");
        }
      })
    );

    kirim.disabled = false;
    scrollTo(0, document.body.scrollHeight);
  };

  kirim.onclick = prosesKirim;
  input.onkeydown = e => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      prosesKirim();
    }
  };
})();
