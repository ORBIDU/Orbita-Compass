import { BRAND } from "@/config/brand";
import fotoApriansyah from "@/assets/publik/tim/apriansyah.webp";
import fotoAri from "@/assets/publik/tim/ari.webp";
import fotoRahmat from "@/assets/publik/tim/rahmat.webp";
import fotoDhiya from "@/assets/publik/tim/dhiya.webp";
import fotoRiza from "@/assets/publik/tim/riza.webp";
import fotoMaulana from "@/assets/publik/tim/maulana.webp";
import fotoNaufal from "@/assets/publik/tim/naufal.webp";
import fotoSyawal from "@/assets/publik/tim/syawal.webp";
import fotoAzalea from "@/assets/publik/tim/azalea.webp";
import fotoDwi from "@/assets/publik/tim/dwi.webp";
import fotoTiur from "@/assets/publik/tim/tiur.webp";
import fotoAlya from "@/assets/publik/tim/alya.webp";

// Teks halaman Tentang Kami (/tentang-kami). Halaman dirombak jadi singkat:
// hero manifesto, cerita satu kalimat, tiga nilai, tim, dan ajakan penutup.

const B = BRAND.name;
const HI = BRAND.audience;

export const TENTANG_PAGE_TITLE = "Tentang Kami";

export const TENTANG_HERO = {
  kicker: `Tentang ${B}`,
  titleTop: "Setiap siswa punya",
  /** Kata yang dilingkari cincin orbit. */
  titleAccent: "orbit",
  titleAfter: "nya sendiri.",
  body: `${B} membantu siswa SMA mengenali diri, menemukan arah pendidikan, dan mulai melangkah, sejak kelas 10.`,
  primary: "Kenalan sama tim kami",
  secondary: "Hubungi kami",
  ilustrasiAlt: "Ilustrasi tiga siswa SMA melayang di antara planet sambil memegang kompas",
};

export const TENTANG_CERITA = {
  kicker: "Cerita kami",
  ilustrasiAlt: "Ilustrasi siswa SMA berdiri bingung di depan papan penunjuk arah dengan jejak bintang di jalan",
  /** Kata-kata kalimat ini menyala satu per satu saat di-scroll. */
  kutipan: "Bagaimana kalau setiap siswa punya cara yang lebih mudah untuk menemukan arah pendidikannya?",
  body: `Nilai, prestasi, dan minat sering berjalan sendiri-sendiri. ${B} menyatukannya jadi satu perjalanan, dari mengenali potensi sampai mulai mengambil langkah.`,
};

export const TENTANG_NILAI = {
  kicker: "Yang kami pegang",
  titleLead: "Tiga langkah,",
  titleAccent: "satu arah",
  items: [
    { ikon: "kenali", title: "Kenali dirimu", body: "Minat, bakat, nilai rapor, dan prestasi dirangkum jadi satu profil yang utuh." },
    { ikon: "arah", title: "Temukan arahmu", body: "Jurusan dan kampus yang cocok, lengkap dengan alasannya. Bukan satu jawaban, tapi pilihan yang dipahami." },
    { ikon: "langkah", title: "Mulai langkahmu", body: "Tujuan diubah jadi latihan dan rencana mingguan lewat Action Plan, didampingi guru BK." },
  ],
} as const;

export interface TeamMember {
  name: string;
  /** Keterangan di bawah nama (asal kampus). */
  role: string;
  /** Foto persegi (src/assets/publik/tim, 320px). Kosong = avatar inisial. */
  photo?: string;
}

const UNSRI = "Universitas Sriwijaya";

export const TENTANG_TIM = {
  kicker: "Tim kami",
  titleLead: "Orang-orang di balik",
  titleAccent: B,
  body: `Dosen dan mahasiswa ${UNSRI} yang peduli pada pendidikan.`,
  dosen: [
    { name: "Apriansyah Putra, S.Kom., M.Kom.", role: UNSRI, photo: fotoApriansyah },
    { name: "Ari Wedhasmara, S.Kom., M.TI.", role: UNSRI, photo: fotoAri },
    { name: "Dr. Rahmat Izwan Heroza, S.T., M.T.", role: UNSRI, photo: fotoRahmat },
  ] satisfies TeamMember[],
  members: [
    { name: "Dhiya Rizki Ramadhani", role: UNSRI, photo: fotoDhiya },
    { name: "Riza Aqilah Nashifah", role: UNSRI, photo: fotoRiza },
    { name: "Maulana Adiatma", role: UNSRI, photo: fotoMaulana },
    { name: "M. Naufal Rafif Pratama", role: UNSRI, photo: fotoNaufal },
    { name: "Syawaluddin Boy Rambe", role: UNSRI, photo: fotoSyawal },
    { name: "Azalea Afifah", role: UNSRI, photo: fotoAzalea },
    { name: "Dwi Putri Ramadhani", role: UNSRI, photo: fotoDwi },
    { name: "Tiur Rizki Sitinjak", role: UNSRI, photo: fotoTiur },
    { name: "Alya Fahira", role: UNSRI, photo: fotoAlya },
  ] satisfies TeamMember[],
};

export const TENTANG_CTA = {
  titleLead: "Ready to find your orbit, ",
  titleAccent: `${HI}?`,
  body: "Kenali dirimu. Temukan arahmu. Mulai langkahmu.",
  cta: `Hadirkan ${B} di Sekolahmu`,
};
