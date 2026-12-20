import { TENTANG_TIM as T, type TeamMember } from "@/content/tentangKami";
import { CONTAINER } from "@/components/landing/primitives";
import Reveal from "@/components/landing/motion/Reveal";
import DoodleLatar from "@/components/landing/DoodleLatar";

/** Dua huruf awal nama, tanpa gelar dan singkatan (mis. "Dr.", "M."). */
function inisial(name: string): string {
  const kata = name
    .split(",")[0]
    .split(/\s+/)
    .filter((w) => w.length > 2 && !w.endsWith("."));
  return (kata[0]?.[0] ?? "") + (kata[1]?.[0] ?? "");
}

const WARNA = [
  "bg-gradient-orbit",
  "bg-gradient-sun",
  "bg-gradient-to-br from-[#7C5CFF] to-[#B07CFF]",
  "bg-gradient-to-br from-[#0E9F6E] to-[#34C38F]",
  "bg-gradient-to-br from-[#E0457B] to-[#FF8A65]",
];

/**
 * Satu kartu orang: avatar (foto kalau ada, kalau belum inisial bergradient), nama,
 * dan asal. HP: mendatar (avatar di kiri); tablet/laptop: tegak di tengah.
 * Saat disentuh kursor kartu sedikit naik dan avatarnya membesar.
 */
function Kartu({ m, i }: { m: TeamMember; i: number }) {
  return (
    <article className="group flex h-full items-center gap-4 rounded-3xl bg-white p-4 shadow-soft ring-1 ring-rim-faint transition duration-300 hover:-translate-y-1.5 hover:shadow-lift sm:flex-col sm:px-5 sm:py-7 sm:text-center">
      <div className="relative shrink-0">
        <div
          className={`grid h-14 w-14 place-items-center overflow-hidden rounded-full text-lg font-bold text-white ring-4 ring-white transition duration-300 group-hover:scale-110 sm:h-20 sm:w-20 sm:text-2xl ${
            m.photo ? "bg-surface-track" : WARNA[i % WARNA.length]
          } shadow-soft`}
        >
          {m.photo ? <img src={m.photo} alt={`Foto ${m.name}`} loading="lazy" width={160} height={160} className="h-full w-full object-cover" /> : <span aria-hidden="true">{inisial(m.name)}</span>}
        </div>
      </div>
      <div className="min-w-0">
        <h3 className="text-[15px] font-bold leading-snug text-space-2 sm:text-base">{m.name}</h3>
        <p className="mt-1 text-sm text-prose-dim">{m.role}</p>
      </div>
    </article>
  );
}

/** Dosen dan tim pengembang setara, dalam satu daftar. */
const SEMUA: TeamMember[] = [...T.dosen, ...T.members];

/** "Tim kami": 12 orang (dosen dan tim pengembang) dalam satu grid kartu sederhana. */
export default function TentangTim() {
  return (
    <section id="tim" aria-labelledby="tentang-tim" className="relative isolate scroll-mt-16 overflow-hidden bg-white py-20 lg:scroll-mt-20 lg:py-28">
      <DoodleLatar ubin={3} />
      <div className={`${CONTAINER} max-w-[1180px]`}>
        <Reveal className="mx-auto max-w-[720px] text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-orbit-1 lg:text-sm">{T.kicker}</span>
          <h2 id="tentang-tim" className="mt-3 text-balance text-[30px] font-bold leading-tight text-space-2 sm:text-[38px] lg:text-[46px]">
            {T.titleLead} <span className="bg-gradient-orbit bg-clip-text text-transparent">{T.titleAccent}</span>
          </h2>
          <p className="mt-3 text-base text-prose lg:text-lg">{T.body}</p>
        </Reveal>

        <ul className="mt-12 grid gap-3 sm:grid-cols-3 sm:gap-5 lg:mt-16 lg:grid-cols-4">
          {SEMUA.map((m, i) => (
            <li key={m.name}>
              <Reveal delay={(i % 4) * 80} className="h-full">
                <Kartu m={m} i={i} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
