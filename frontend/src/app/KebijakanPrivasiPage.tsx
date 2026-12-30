import { BRAND, CONTACT, whatsappLink } from "@/config/brand";
import { PAGE_TITLES } from "@/content/common";
import { usePageTitle } from "@/lib/usePageTitle";

const SECTIONS = [
  {
    title: "1. Data yang Kami Kumpulkan",
    body: `Kami mengumpulkan data yang kamu berikan saat mendaftar dan menggunakan ${BRAND.name}, seperti nama lengkap, email, foto profil (opsional), asal sekolah, kelas, kota, nilai rapor, prestasi, hasil asesmen minat bakat, serta riwayat latihan soal.`,
  },
  {
    title: "2. Cara Kami Menggunakan Data",
    body: `Data digunakan untuk menyediakan layanan akun, menampilkan rekomendasi jurusan/kampus, menghitung simulasi rasionalisasi SNBP, menyajikan latihan soal sesuai subtes, serta membantu pemantauan belajar bagi akun yang terhubung dengan sekolah.`,
  },
  {
    title: "3. Penyimpanan & Keamanan Sesi",
    body: `Password disimpan dalam bentuk terenkripsi (bcrypt). Sesi login memakai cookie httpOnly yang tidak dapat dibaca oleh skrip browser untuk mencegah pencurian sesi. Untuk pengguna yang masuk dengan Google, kami hanya menerima informasi profil dasar (nama, email, dan foto profil).`,
  },
  {
    title: "4. Berbagi Data dengan Pihak Ketiga",
    body: `Kami tidak menjual data pribadimu. Pemrosesan otomatis tertentu (misalnya pembuatan soal latihan AI atau analisis rekomendasi) dapat menggunakan penyedia layanan infrastruktur cloud dan AI dengan prinsip minimalisasi data.`,
  },
  {
    title: "5. Hak Pengguna & Penghapusan Data",
    body: `Kamu berhak memperbarui data profil serta meminta akses atau penghapusan akun dan data pribadimu kapan saja dengan menghubungi tim ${BRAND.name} melalui kontak resmi di bawah ini.`,
  },
];

export default function KebijakanPrivasiPage() {
  usePageTitle(PAGE_TITLES.kebijakanPrivasi);
  return (
    <main className="mx-auto max-w-3xl px-5 pb-20 pt-28 sm:px-8 lg:pt-32">
      <p className="text-xs font-semibold uppercase tracking-[0.8px] text-orbit-1">Dokumen Legal</p>
      <h1 className="mt-2 text-3xl font-bold tracking-[-0.5px] text-space-2 sm:text-4xl">Kebijakan Privasi</h1>
      <p className="mt-2 text-sm text-prose">Versi 2026-10 · Berlaku untuk layanan {BRAND.name} di orbidu.com</p>

      <div className="mt-8 flex flex-col gap-6 rounded-card border border-edge bg-white p-6 shadow-sm sm:p-8">
        {SECTIONS.map((s) => (
          <section key={s.title} className="flex flex-col gap-2">
            <h2 className="text-lg font-bold text-space-2">{s.title}</h2>
            <p className="text-[15px] leading-[1.7] text-prose">{s.body}</p>
          </section>
        ))}

        <section className="rounded-xl bg-cloud p-4 text-sm leading-relaxed text-space-1">
          Untuk permintaan akses, koreksi, atau penghapusan data pribadi, hubungi{" "}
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
