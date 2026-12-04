import StaffHero from "@/components/portal/StaffHero";
import { BK_HERO } from "@/content/bk";
import type { BkTeacherProfile } from "@/types/bk";

interface BkHeroProps {
  guru: BkTeacherProfile;
  /** Belum ada (data belum dimuat) → chip ringkasan tidak ditampilkan. */
  totalKelas?: number;
  totalSiswa?: number;
}

/** Hero Beranda Guru BK (komponen bersama: StaffHero). */
export default function BkHero({ guru, totalKelas, totalSiswa }: BkHeroProps) {
  return (
    <StaffHero
      name={guru.name}
      body={BK_HERO.body}
      chips={[
        guru.semester,
        guru.tahunAjaran && BK_HERO.tahunAjaran(guru.tahunAjaran),
        totalKelas != null && totalSiswa != null ? BK_HERO.ringkasan(totalKelas, totalSiswa) : null,
      ]}
    />
  );
}
