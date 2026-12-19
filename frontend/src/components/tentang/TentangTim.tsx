import { GraduationCap } from "lucide-react";
import { TENTANG_TIM, type TeamMember } from "@/content/tentangKami";
import { Badge, CONTAINER } from "@/components/landing/primitives";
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

/** Warna avatar bergantian supaya kartu tidak seragam. */
const WARNA = ["bg-gradient-orbit", "bg-gradient-sun", "bg-gradient-to-br from-[#7C5CFF] to-[#B07CFF]", "bg-gradient-to-br from-[#0E9F6E] to-[#34C38F]"];

function Kartu({ member, i, dosen }: { member: TeamMember; i: number; dosen?: boolean }) {
  return (
    <Reveal delay={(i % 4) * 80} className="h-full">
      <article className="group relative flex h-full flex-col items-center rounded-[24px] bg-white px-4 pb-6 pt-7 text-center shadow-card ring-1 ring-rim-faint transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
        <span className="relative">
          {/* Cincin orbit putus-putus yang berputar pelan di sekitar avatar. */}
          <span aria-hidden="true" className="absolute -inset-2 rounded-full border-2 border-dashed border-orbit-2/30 motion-safe:animate-ob-orbit" />
          {member.photo ? (
            <img src={member.photo} alt="" className="relative h-24 w-24 rounded-full object-cover lg:h-28 lg:w-28" />
          ) : (
            <span
              aria-hidden="true"
              className={`relative grid h-24 w-24 place-items-center rounded-full text-2xl font-bold text-white transition-transform duration-300 group-hover:scale-105 lg:h-28 lg:w-28 lg:text-3xl ${WARNA[i % WARNA.length]}`}
            >
              {inisial(member.name)}
            </span>
          )}
          {dosen && (
            <span aria-hidden="true" className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full bg-white text-sun-1 shadow-card">
              <GraduationCap size={17} />
            </span>
          )}
        </span>
        <h4 className="mt-5 text-balance text-[15px] font-bold leading-snug text-space-2 lg:text-base">{member.name}</h4>
        <p className="mt-1 text-[13px] text-prose">{member.role}</p>
      </article>
    </Reveal>
  );
}

/** Meet the Team: dosen di baris pertama, lalu sembilan anggota tim dalam grid. */
export default function TentangTim() {
  const T = TENTANG_TIM;
  return (
    <section aria-labelledby="tentang-tim" className="relative isolate overflow-hidden bg-surface-blue/60 py-16 lg:py-24">
      <DoodleLatar ubin={6} />
      <div className={`${CONTAINER} flex flex-col items-center xl:max-w-[1200px]`}>
        <Badge>{T.badge}</Badge>
        <h2 id="tentang-tim" className="mt-3 text-[26px] font-bold text-space-2 lg:text-[38px]">
          {T.title}
        </h2>
        <p className="mt-3 max-w-[720px] text-center text-base leading-[1.65] text-prose">{T.body}</p>

        <h3 className="mt-12 text-sm font-bold uppercase tracking-[0.1em] text-orbit-1">{T.dosenTitle}</h3>
        <ul className="mt-5 grid w-full max-w-[860px] grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:gap-6">
          {T.dosen.map((m, i) => (
            <li key={m.name}>
              <Kartu member={m} i={i + 1} dosen />
            </li>
          ))}
        </ul>

        <h3 className="mt-14 text-sm font-bold uppercase tracking-[0.1em] text-orbit-1">{T.timTitle}</h3>
        <ul className="mt-5 grid w-full max-w-[860px] grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6">
          {T.members.map((m, i) => (
            // HP (2 kolom): anggota terakhir di tengah supaya tidak sendirian di kiri.
            <li key={m.name} className="max-sm:last:col-span-2 max-sm:last:mx-auto max-sm:last:w-[calc(50%-8px)]">
              <Kartu member={m} i={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
