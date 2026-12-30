import { BRAND, CONTACT, whatsappLink } from "@/config/brand";
import { PAGE_TITLES } from "@/content/common";
import { usePageTitle } from "@/lib/usePageTitle";

const SECTIONS = [
  {
    title: "1. Penerimaan Ketentuan",
    body: `Dengan membuat akun atau menggunakan layanan ${BRAND.name}, kamu menyetujui Syarat & Ketentuan ini beserta Kebijakan Privasi kami. Jika kamu berusia di bawah 18 tahun, pastikan orang tua atau wali mengetahui penggunaan platform ini.`,
  },
  {
    title: "2. Akun & Keamanan",
    body: `Kamu bertanggung jawab menjaga kerahasiaan email dan password akunmu. Untuk akun sekolah yang dibuat oleh admin, kamu wajib mengganti password awal saat login pertama. Laporkan segera jika menemukan aktivitas mencurigakan di akunmu.`,
  },
  {
    title: "3. Penggunaan yang Diperbolehkan",
    body: `Platform ini ditujukan untuk eksplorasi jurusan, simulasi persiapan seleksi, pencatatan nilai rapor dan prestasi, serta latihan soal belajar. Kamu dilarang menyalahgunakan API, menyebarkan konten melanggar hukum, atau mencoba mengakses data akun pengguna lain.`,
  },
  {
    title: "4. Sifat Informasi & Rekomendasi",
    body: `Hasil analisis minat bakat, simulasi rasionalisasi SNBP, serta pembahasan latihan soal bersifat sebagai alat bantu pengambilan keputusan dan latihan belajar—bukan jaminan kelulusan seleksi resmi perguruan tinggi atau kedinasan.`,
  },
  {
    title: "5. Perubahan Layanan & Ketentuan",
    body: `Kami dapat memperbarui fitur maupun ketentuan ini sewaktu-waktu sesuai perkembangan layanan dan peraturan yang berlaku. Versi terbaru selalu tersedia di halaman ini.`,
  },
];

export default function SyaratKetentuanPage() {
  usePageTitle(PAGE_TITLES.syaratKetentuan);
  return (
    <main className="mx-auto max-w-3xl px-5 pb-20 pt-28 sm:px-8 lg:pt-32">
      <p className="text-xs font-semibold uppercase tracking-[0.8px] text-orbit-1">Dokumen Legal</p>
      <h1 className="mt-2 text-3xl font-bold tracking-[-0.5px] text-space-2 sm:text-4xl">Syarat &amp; Ketentuan</h1>
      <p className="mt-2 text-sm text-prose">Versi 2026-10 · Berlaku untuk layanan {BRAND.name} di orbidu.com</p>

      <div className="mt-8 flex flex-col gap-6 rounded-card border border-edge bg-white p-6 shadow-sm sm:p-8">
        {SECTIONS.map((s) => (
          <section key={s.title} className="flex flex-col gap-2">
            <h2 className="text-lg font-bold text-space-2">{s.title}</h2>
            <p className="text-[15px] leading-[1.7] text-prose">{s.body}</p>
          </section>
        ))}

        <section className="rounded-xl bg-cloud p-4 text-sm leading-relaxed text-space-1">
          Ada pertanyaan mengenai ketentuan ini? Hubungi kami melalui{" "}
          <a href={`mailto:${CONTACT.email}`} className="font-semibold text-orbit-1 hover:underline">
            {CONTACT.email}
          </a>{" "}
          atau{" "}
          <a href={whatsappLink("faq")} target="_blank" rel="noopener noreferrer" className="font-semibold text-orbit-1 hover:underline">
            WhatsApp {BRAND.name}
          </a>
          .
        </section>
      </div>
    </main>
  );
}
