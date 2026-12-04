import StaffHero from "@/components/portal/StaffHero";
import { WALI_HERO } from "@/content/wali";
import type { WaliTeacherProfile } from "@/types/wali";

interface WaliHeroProps {
  wali: WaliTeacherProfile;
  /** Belum ada (data belum dimuat) → chip jumlah siswa tidak ditampilkan. */
  totalStudents?: number;
}

/** Hero Beranda Wali Kelas (komponen bersama: StaffHero). */
export default function WaliHero({ wali, totalStudents }: WaliHeroProps) {
  return (
    <StaffHero
      name={wali.name}
      body={WALI_HERO.body}
      chips={[
        wali.kelas && WALI_HERO.kelas(wali.kelas),
        wali.semester,
        wali.tahunAjaran && WALI_HERO.tahunAjaran(wali.tahunAjaran),
        totalStudents != null ? WALI_HERO.siswa(totalStudents) : null,
      ]}
    />
  );
}
