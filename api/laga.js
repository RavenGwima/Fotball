// Kunci API disimpan di Vercel (Environment Variable API_KEY), tidak terlihat pengunjung.
const LIGA=[39,140,135,78,61,274,233,88,188,144,98,296]; // Inggris..Indonesia, Mesir, Belanda, Australia, Belgia, Jepang, Thailand
module.exports=async(req,res)=>{
 const hariIni=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Jakarta"});
 const geser=[-1,0,1].map(n=>new Date(Date.parse(hariIni)+n*864e5).toISOString().slice(0,10));
 const tgl=req.query.tanggal;
 if(!geser.includes(tgl))return res.status(400).json({error:"tanggal di luar kemarin-besok"});
 const r=await fetch(`https://v3.football.api-sports.io/fixtures?date=${tgl}&timezone=Asia/Jakarta`,{headers:{"x-apisports-key":process.env.API_KEY}});
 const j=await r.json();
 if(!r.ok||Object.keys(j.errors||{}).length)return res.status(502).json({error:j.errors||r.status});
 // hemat kuota gratis (100/hari): hari ini diperbarui tiap 20 menit, lainnya tiap 6 jam
 res.setHeader("Cache-Control",`s-maxage=${tgl==hariIni?1200:21600}`);
 res.json(j.response.filter(x=>LIGA.includes(x.league.id)||x.league.country=="World").map(x=>({
  id:x.fixture.id,tanggal:x.fixture.date.slice(0,10),jam:x.fixture.date.slice(11,16),
  liga:x.league.country=="World"?x.league.name:`${x.league.name} (${x.league.country})`,
  laga:`${x.teams.home.name} vs ${x.teams.away.name}`,
  skor:x.goals.home==null?"":`${x.goals.home}-${x.goals.away}`})));
};
