import { useState, type FormEvent } from "react";
import { AtSign, ExternalLink, Mail, MapPin, MessageCircle, Send, type LucideIcon } from "lucide-react";
import { FAQ_KONTAK, faqWhatsappMessage, type KontakIcon } from "@/content/faq";
import { whatsappTextLink } from "@/config/brand";
import { JudulAksen, pillClasses } from "@/components/landing/primitives";
import DoodleLatar from "@/components/landing/DoodleLatar";

const ICONS: Record<KontakIcon, { Icon: LucideIcon; tone: string }> = {
  mail: { Icon: Mail, tone: "bg-gradient-orbit" },
  instagram: { Icon: AtSign, tone: "bg-gradient-sun" },
  lokasi: { Icon: MapPin, tone: "bg-gradient-to-br from-emerald-500 to-teal-400" },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INPUT =
  "w-full rounded-2xl border border-white/10 bg-white px-4 text-[15px] text-space-2 placeholder:text-prose-dim focus:border-sun-1 focus:outline-none focus:ring-2 focus:ring-sun-1/40";

/** Kontak resmi + form pesan. Form belum punya endpoint, jadi dikirim lewat WhatsApp. */
export default function FaqKontak() {
  const K = FAQ_KONTAK;
  const F = K.form;
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [pesan, setPesan] = useState("");
  const [error, setError] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!nama.trim() || !pesan.trim()) return setError(F.wajib);
    if (email.trim() && !EMAIL_RE.test(email.trim())) return setError(F.emailSalah);
    setError("");
    window.open(whatsappTextLink(faqWhatsappMessage({ nama, email, pesan })), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="kontak" className="relative isolate scroll-mt-20 bg-white">
      <DoodleLatar />
      <div className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <header className="mx-auto flex max-w-[720px] flex-col items-center gap-3 text-center">
          <JudulAksen lead={K.titleLead} accent={K.titleAccent} />
          <p className="text-base leading-[1.65] text-prose lg:text-lg">{K.body}</p>
        </header>

        <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
          {/* Kontak resmi: kartu dibagi rata setinggi form supaya tidak ada ruang kosong. */}
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="text-xl font-bold text-space-2">{K.resmi.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-prose">{K.resmi.body}</p>
            </div>
            <ul className="flex flex-1 flex-col gap-3">
              {K.resmi.items.map((item) => {
                const { Icon, tone } = ICONS[item.icon];
                const body = (
                  <>
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white shadow-card ${tone}`}>
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-xs font-semibold uppercase tracking-[0.1em] text-prose-dim">{item.label}</span>
                      <span className="truncate text-base font-bold text-space-2 lg:text-[17px]">{item.value}</span>
                    </span>
                    {item.href && <ExternalLink size={17} aria-hidden="true" className="shrink-0 text-prose-dim transition group-hover:text-orbit-1" />}
                  </>
                );
                const cls = "group flex h-full items-center gap-4 rounded-[20px] border border-rim bg-white px-5 py-4 shadow-card";
                return (
                  <li key={item.label} className="lg:flex-1">
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className={`${cls} transition hover:-translate-y-0.5 hover:border-orbit-2/50 hover:shadow-lift`}>
                        {body}
                      </a>
                    ) : (
                      <div className={cls}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <p className="flex gap-3 rounded-[20px] bg-surface-blue px-5 py-4 text-sm leading-relaxed text-space-2">
              <MessageCircle size={19} aria-hidden="true" className="mt-0.5 shrink-0 text-orbit-1" />
              {K.resmi.note}
            </p>
          </div>

          {/* Form pesan */}
          <form onSubmit={submit} noValidate className="on-dark relative isolate flex flex-col gap-4 overflow-hidden rounded-[24px] bg-gradient-navy p-6 shadow-lift lg:p-8">
            <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full border-2 border-white/10" />
            <span aria-hidden="true" className="pointer-events-none absolute -right-6 -top-6 -z-10 h-28 w-28 rounded-full border border-white/10" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-16 -z-10 h-56 w-56 rounded-full bg-orbit-2/20 blur-3xl" />
            <div className="flex items-start gap-3.5">
              <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-sun text-space-2 shadow-sun">
                <Send size={19} />
              </span>
              <div>
                <h3 className="text-xl font-bold text-white">{F.title}</h3>
                <p className="mt-1 text-sm text-night-sub">{F.body}</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-white">
                {F.nama}
                <input value={nama} onChange={(e) => setNama(e.target.value)} placeholder={F.namaPlaceholder} autoComplete="name" className={`${INPUT} h-12`} />
              </label>
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-white">
                {F.email}
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={F.emailPlaceholder} autoComplete="email" className={`${INPUT} h-12`} />
              </label>
            </div>
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-white">
              {F.pesan}
              <textarea value={pesan} onChange={(e) => setPesan(e.target.value)} placeholder={F.pesanPlaceholder} rows={5} className={`${INPUT} resize-y py-3`} />
            </label>
            {error && (
              <p role="alert" className="text-sm font-semibold text-sun-2">
                {error}
              </p>
            )}
            <button type="submit" className={pillClasses("sun", "mt-1 h-12 w-full text-[15px]")}>
              {F.kirim}
            </button>
            <p className="text-center text-xs text-night-text">{F.hint}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
