"use client";
import {useState} from "react";

export default function BookingForm(){
  const [sent,setSent]=useState(false); const [loading,setLoading]=useState(false); const [visitType,setVisitType]=useState("studio");
  async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setLoading(true);const data=Object.fromEntries(new FormData(e.currentTarget));const r=await fetch("/api/appointments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});setLoading(false);if(r.ok)setSent(true)}
  if(sent)return <div className="rounded-2xl bg-sage/30 p-8 text-center"><h3 className="serif text-3xl">Talebiniz alındı.</h3><p className="mt-3">Ekibimiz uygunluğu kontrol edip sizinle iletişime geçecek.</p></div>;
  return <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
    {[['firstName','Adınız'],['lastName','Soyadınız'],['phone','Telefon'],['date','Tercih ettiğiniz tarih']].map(([name,label])=><label key={name} className="text-sm">{label}<input required name={name} type={name==="date"?"date":"text"} className="mt-2 w-full rounded-full border border-bronze/25 bg-transparent px-5 py-3 outline-none focus:border-bronze" /></label>)}
    <label className="text-sm md:col-span-2">Hizmet<select name="service" className="mt-2 w-full rounded-full border border-bronze/25 bg-transparent px-5 py-3"><option>GMVA Nails</option><option>GMVA Makeup</option><option>Brows & Lashes</option><option>Foot Spa</option></select></label>
    <label className="text-sm md:col-span-2">Randevu deneyimi<select name="locationType" value={visitType} onChange={e=>setVisitType(e.target.value)} className="mt-2 w-full rounded-full border border-bronze/25 bg-transparent px-5 py-3"><option value="studio">GMVA Beauty Studio</option><option value="on-location">GMVA Beauty On Location</option></select></label>
    {visitType==="on-location"&&<label className="text-sm md:col-span-2">Hizmet adresi<input required name="locationAddress" placeholder="Ev, otel veya etkinlik alanı adresi" className="mt-2 w-full rounded-full border border-bronze/25 bg-transparent px-5 py-3 outline-none focus:border-bronze" /></label>}
    <label className="text-sm md:col-span-2">Notunuz<textarea name="note" rows={3} className="mt-2 w-full rounded-2xl border border-bronze/25 bg-transparent px-5 py-3" /></label><label className="flex gap-2 text-sm md:col-span-2"><input required type="checkbox" name="consent" /> Aydınlatma metnini okudum ve randevu talebimi onaylıyorum.</label><button disabled={loading} className="rounded-full bg-ink px-7 py-3 text-cream md:col-span-2">{loading?"Gönderiliyor…":"Randevu talebi gönder"}</button>
  </form>
}
