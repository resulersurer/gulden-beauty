import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Instagram, Sparkles } from "lucide-react";
import BookingForm from "@/components/booking-form";

const categories = [
  { title: "GMVA Nails", text: "Zarif detaylar, kusursuz dokunuşlar.", color: "bg-rose" },
  { title: "GMVA Makeup", text: "Işığınızı ortaya çıkaran profesyonel makyaj.", color: "bg-champagne" },
  { title: "Brows & Lashes", text: "Bakışlarınızın en doğal ve güçlü hali.", color: "bg-sand" },
  { title: "GMVA Foot Spa", text: "Kendinize ayırdığınız yenileyici an.", color: "bg-sage" },
];

export default function Home() {
  return (
    <main>
      <nav className="mx-auto flex max-w-6xl items-center justify-between border-b border-bronze/10 px-6 py-6">
        <Link href="#top" className="serif text-2xl tracking-wide text-bronze">GMVA <i>Beauty</i></Link>
        <div className="hidden gap-8 text-sm md:flex"><a href="#services">Hizmetlerimiz</a><a href="#about">Hakkımızda</a><a href="#gallery">Galeri</a><a href="#contact">İletişim</a></div>
        <a href="#booking" className="rounded-full bg-ink px-5 py-3 text-sm text-cream">Randevu al <ArrowUpRight className="inline" size={16}/></a>
      </nav>

      <section id="top" className="mx-auto max-w-6xl px-6 pb-20 pt-14">
        <div className="grid items-center gap-10 md:grid-cols-[.8fr_1.2fr]">
          <div className="order-2 md:order-1"><p className="mb-5 text-sm uppercase tracking-[.25em] text-bronze">Beauty studio · İstanbul</p><h1 className="serif text-6xl leading-[.95] text-bronze md:text-8xl">Güzellik,<br/><i>senin imzan.</i></h1><p className="mt-8 max-w-sm text-lg leading-relaxed text-ink/70">Kendine ayırdığın en güzel an. Nail, makyaj, kaş, kirpik ve spa pedikür deneyimi.</p><div className="mt-8 flex gap-3"><a href="#booking" className="rounded-full bg-ink px-6 py-3 text-cream">Randevu al</a><a href="#services" className="rounded-full border border-ink/30 px-6 py-3">Keşfet <ArrowDown className="inline" size={15}/></a></div></div>
          <div className="relative order-1 overflow-hidden rounded-[8rem] rounded-bl-3xl bg-sand/30 md:order-2"><Image src="/images/gmva-beauty-experience.png" alt="GMVA Beauty zarif güzellik deneyimi" width={1536} height={1024} priority className="h-[440px] w-full object-cover object-right md:h-[620px]" /><div className="absolute bottom-5 left-5 rounded-full bg-cream/90 px-4 py-2 text-xs uppercase tracking-[.2em] text-bronze">Güzellik, senin imzan.</div></div>
        </div>
        <div className="mt-12 overflow-hidden rounded-3xl"><Image src="/images/gmva-beauty-experience.png" alt="GMVA Beauty hizmet deneyimleri" width={1536} height={1024} className="h-48 w-full object-cover object-bottom md:h-72" /></div>
      </section>

      <section id="services" className="bg-ink px-6 py-24 text-cream"><div className="mx-auto max-w-6xl"><p className="text-sm uppercase tracking-[.25em] text-sand">Uzmanlık alanlarımız</p><h2 className="serif mt-4 text-5xl">Kendinize iyi bakmanın<br/><i>en güzel yolları.</i></h2><div className="mt-14 grid gap-4 md:grid-cols-4">{categories.map((c,i)=><article key={c.title} className={`${c.color} min-h-72 rounded-[2rem] p-6 text-ink`}><span className="text-sm">0{i+1}</span><h3 className="serif mt-28 text-2xl">{c.title}</h3><p className="mt-2 text-sm opacity-70">{c.text}</p></article>)}</div></div></section>

      <section id="gallery" className="mx-auto max-w-6xl px-6 py-28"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="text-sm uppercase tracking-[.25em] text-bronze">GMVA dünyasından</p><h2 className="serif mt-4 text-5xl text-bronze">Zarafet, her<br/><i>detayda.</i></h2></div><p className="max-w-xs text-sm leading-relaxed text-ink/60">Işığı, dokuyu ve huzuru bir araya getiren bir güzellik deneyimi için tasarlandı.</p></div><div className="mt-12 grid gap-5 md:grid-cols-12 md:grid-rows-2"><div className="overflow-hidden rounded-[3rem] md:col-span-7 md:row-span-2"><Image src="/images/gmva-architecture.png" alt="GMVA Beauty iç mimari ve resepsiyon" width={1536} height={1024} className="h-full min-h-[520px] w-full object-cover object-left" /></div><div className="overflow-hidden rounded-[2rem] md:col-span-5"><Image src="/images/gmva-beauty-experience.png" alt="Protez tırnak ve makyaj deneyimi" width={1536} height={1024} className="h-64 w-full object-cover object-bottom" /></div><div className="flex items-end rounded-[2rem] bg-sage/40 p-8 md:col-span-5"><div><Sparkles className="mb-8 text-bronze" size={22}/><p className="serif text-3xl text-bronze">Kendinize ayırdığınız en güzel an.</p></div></div></div></section>

      <section id="about" className="bg-sand/30 px-6 py-28"><div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2"><div className="overflow-hidden rounded-[3rem]"><Image src="/images/gmva-architecture.png" alt="GMVA Beauty mimari kimliği" width={1536} height={1024} className="h-[460px] w-full object-cover object-right" /></div><div><p className="text-sm uppercase tracking-[.25em] text-bronze">GMVA Beauty</p><h2 className="serif mt-8 text-5xl text-bronze">Güzelliğiniz,<br/><i>ritüeliniz.</i></h2><p className="mt-8 text-xl leading-relaxed">GMVA Beauty, Gülşen Mammadova’nın zarafet, özen ve profesyonellik anlayışıyla şekillenen premium bir güzellik stüdyosudur.</p><p className="mt-5 text-ink/60">Burada her detay, kendinizi iyi hissetmeniz için tasarlandı. Gerçek deneyiminizi birlikte oluşturalım.</p></div></div></section>
      <section id="booking" className="bg-rose/30 px-6 py-24"><div className="mx-auto max-w-4xl"><p className="text-sm uppercase tracking-[.25em] text-bronze">İlk adım</p><h2 className="serif mt-3 mb-10 text-5xl text-bronze">Randevunuzu <i>planlayın.</i></h2><BookingForm/></div></section>
      <footer id="contact" className="bg-ink px-6 py-10 text-cream"><div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 md:flex-row"><span className="serif text-2xl">GMVA Beauty</span><span className="text-sm text-cream/60">Zarif güzellik deneyimi · Gülşen Mammadova</span><span><Instagram size={18}/></span></div></footer>
    </main>
  );
}
