const SITUS = { nama: "LIONSITE", cs: "https://wa.me/6283171084761" };
let LIGA = [], DATA = [];
const aman = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);

async function ambilTanggal(t) {
  const kunciCache = "lionsite_jadwal_" + t;
  const tersimpan = localStorage.getItem(kunciCache);
  if (tersimpan) {
    try {
      const { waktu, data } = JSON.parse(tersimpan);
      if (Date.now() - waktu < 15 * 60 * 1000 && Array.isArray(data)) return data;
    } catch (e) {}
  }

  const r = await fetch("/api/laga?tanggal=" + t);
  const j = await r.json();
  if (!r.ok) throw new Error(j.error || `Gagal memuat (${r.status})`);

  localStorage.setItem(kunciCache, JSON.stringify({ waktu: Date.now(), data: j }));
  return j;
}

async function muat() {
  const tgl = [-1, 0, 1].map(n =>
    new Date(Date.now() + n * 864e5).toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" })
  );
  try {
    const hasil = await Promise.all(tgl.map(ambilTanggal));
    DATA = hasil.flat().map(x => {
      const p = (typeof PREDIKSI !== "undefined" ? PREDIKSI[x.id] : null) || {};
      const opsi = {};
      [["Aman", "aman"], ["Sedang", "sedang"], ["Berani", "berani"]].forEach(([n, k]) => {
        if (p[k]) opsi[n] = p[k];
      });
      return {
        ...x,
        liga: aman(x.liga),
        laga: aman(x.laga),
        opsi,
        form: p.form || {},
        cedera: p.cedera || [],
        hasil: p.hasil || "",
        pilihan: p.sedang ? `${p.sedang[0]} (${p.sedang[1]}%)` : "Belum ada prediksiku",
        catatan: (p.catatan || "") + ` ID ${x.id}`
      };
    });
    LIGA = [...new Set(DATA.map(d => d.liga))].sort();
    const elLiga = document.getElementById("liga");
    if (elLiga) elLiga.innerHTML = "";
    if (typeof gambar === "function") gambar();
  } catch (e) {
    const elAngka = document.getElementById("angka");
    if (elAngka) elAngka.textContent = "Kendala jadwal: " + (e.message || "Cek API_KEY atau kuota, lalu muat ulang.");
  }
}

addEventListener("load", () => {
  muat();
  setInterval(muat, 9e5);
});
