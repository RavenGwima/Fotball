const SITUS={nama:"LIONSITE",cs:"https://wa.me/6283171084761"};
let LIGA=[],DATA=[];
const aman=t=>String(t).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
async function muat(){
 const tgl=[-1,0,1].map(n=>new Date(Date.now()+n*864e5).toLocaleDateString("en-CA",{timeZone:"Asia/Jakarta"}));
 try{
  const hasil=await Promise.all(tgl.map(t=>fetch("/api/laga?tanggal="+t).then(r=>{if(!r.ok)throw 0;return r.json()})));
  DATA=hasil.flat().map(x=>{const p=PREDIKSI[x.id]||{};const opsi={};
   [["Aman","aman"],["Sedang","sedang"],["Berani","berani"]].forEach(([n,k])=>{if(p[k])opsi[n]=p[k]});
   return{...x,liga:aman(x.liga),laga:aman(x.laga),opsi,form:p.form||{},cedera:p.cedera||[],hasil:p.hasil||"",
    pilihan:p.sedang?`${p.sedang[0]} (${p.sedang[1]}%)`:"Belum ada prediksiku",catatan:(p.catatan||"")+` ID ${x.id}`}});
  LIGA=[...new Set(DATA.map(d=>d.liga))].sort();
  document.getElementById("liga").innerHTML="";gambar();
 }catch(e){document.getElementById("angka").textContent="Jadwal belum bisa dimuat. Cek API_KEY atau kuota, lalu muat ulang."}
}
addEventListener("load",()=>{muat();setInterval(muat,6e5)});
