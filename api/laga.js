// Kunci API disimpan di Vercel (Environment Variable API_KEY), tidak terlihat pengunjung.
const LIGA = [
  39, 40, 45, 48,   // Inggris (EPL, Championship, FA Cup, Carabao)
  140, 141, 143,    // Spanyol (La Liga, Segunda, Copa del Rey)
  135, 136, 137,    // Italia (Serie A, Serie B, Coppa Italia)
  78, 79, 81,       // Jerman (Bundesliga, 2. Bundesliga, DFB Pokal)
  61, 62, 66,       // Prancis (Ligue 1, Ligue 2, Coupe de France)
  2, 3, 848,        // UEFA (UCL, UEL, UECL)
  274, 233, 88,     // Indonesia (Liga 1), Mesir, Belanda (Eredivisie)
  188, 144, 98,     // Australia, Belgia, Jepang (J1)
  296, 307, 13, 11  // Thailand, Arab Saudi, Libertadores, Sudamericana
];

module.exports = async (req, res) => {
  try {
    if (!process.env.API_KEY) {
      return res.status(500).json({ error: "API_KEY belum diatur di Environment Variables Vercel." });
    }

    const hariIni = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
    const geser = [-1, 0, 1].map(n => new Date(Date.parse(hariIni) + n * 864e5).toISOString().slice(0, 10));
    const tgl = req.query.tanggal;

    if (!geser.includes(tgl)) {
      return res.status(400).json({ error: "tanggal di luar kemarin-besok" });
    }

    const r = await fetch(`https://v3.football.api-sports.io/fixtures?date=${tgl}&timezone=Asia/Jakarta`, {
      headers: { "x-apisports-key": process.env.API_KEY.trim() }
    });
    const j = await r.json();

    if (!r.ok || (j.errors && Object.keys(j.errors).length > 0)) {
      const pesanErr = typeof j.errors === "object" ? Object.values(j.errors).join(", ") : `HTTP ${r.status}`;
      return res.status(502).json({ error: pesanErr });
    }

    const semuaLaga = j.response || [];
    let terpilih = semuaLaga.filter(x => LIGA.includes(x.league.id) || x.league.country === "World");

    // Fallback: jika liga utama sedang libur di tanggal ini, tampilkan maksimal 30 pertandingan teratas
    if (!terpilih.length && semuaLaga.length) {
      terpilih = semuaLaga.slice(0, 30);
    }

    // Hemat kuota gratis (100/hari): hari ini diperbarui tiap 20 menit, lainnya tiap 6 jam
    res.setHeader("Cache-Control", `s-maxage=${tgl === hariIni ? 1200 : 21600}, stale-while-revalidate=600`);
    res.json(terpilih.map(x => ({
      id: x.fixture.id,
      tanggal: x.fixture.date.slice(0, 10),
      jam: x.fixture.date.slice(11, 16),
      liga: x.league.country === "World" ? x.league.name : `${x.league.name} (${x.league.country})`,
      laga: `${x.teams.home.name} vs ${x.teams.away.name}`,
      skor: x.goals.home == null ? "" : `${x.goals.home}-${x.goals.away}`
    })));
  } catch (err) {
    res.status(500).json({ error: err.message || "Gagal memuat jadwal dari server." });
  }
};
