import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/email")({
  head: () => ({
    meta: [
      { title: "Materi Email" },
      { name: "description", content: "Pengertian, fungsi, struktur, jenis, kelebihan dan kekurangan Email." },
    ],
  }),
  component: EmailPage,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-card p-6">
      <h2 className="text-xl font-semibold text-card-foreground">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

function EmailPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <header className="mb-8">
        <p className="text-sm font-medium uppercase tracking-wider text-primary">Materi 2</p>
        <h1 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">Email</h1>
        <p className="mt-2 text-muted-foreground">Surat elektronik untuk komunikasi modern melalui internet.</p>
      </header>

      <div className="space-y-6">
        <Section title="Pengertian Email">
          <p>
            <strong>Email (Electronic Mail)</strong> adalah sarana pengiriman dan penerimaan pesan
            atau surat dalam bentuk elektronik melalui jaringan internet. Email memungkinkan
            pengguna berkomunikasi dengan cepat tanpa batas jarak dan waktu.
          </p>
        </Section>

        <Section title="Fungsi Email">
          <ul className="list-disc space-y-1 pl-5">
            <li>Mengirim dan menerima pesan secara cepat dan efisien.</li>
            <li>Sebagai identitas digital untuk mendaftar layanan online.</li>
            <li>Mengirim dokumen, gambar, video, atau lampiran lainnya.</li>
            <li>Sarana komunikasi resmi dalam dunia kerja, pendidikan, dan bisnis.</li>
          </ul>
        </Section>

        <Section title="Struktur Alamat Email">
          <p>Sebuah alamat email memiliki tiga bagian utama:</p>
          <div className="rounded-lg bg-muted p-4 font-mono text-base">
            <span className="text-primary">nama_pengguna</span>
            <span className="text-foreground">@</span>
            <span className="text-primary">domain</span>
            <span className="text-muted-foreground">.com</span>
          </div>
          <ul className="list-disc space-y-1 pl-5">
            <li><strong>Nama pengguna (username)</strong> – identitas pemilik akun, contoh: <code className="rounded bg-muted px-1">budi.santoso</code></li>
            <li><strong>Tanda @ (at)</strong> – pemisah antara username dan domain.</li>
            <li><strong>Domain</strong> – penyedia layanan email, contoh: <code className="rounded bg-muted px-1">gmail.com</code>, <code className="rounded bg-muted px-1">yahoo.com</code></li>
          </ul>
          <p>Contoh lengkap: <code className="rounded bg-muted px-1.5 py-0.5">budi.santoso@gmail.com</code></p>
        </Section>

        <Section title="Jenis Email">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg bg-muted p-4">
              <h3 className="font-semibold text-foreground">Email Personal</h3>
              <p className="mt-1 text-sm">
                Digunakan untuk keperluan pribadi seperti berkomunikasi dengan teman, keluarga, atau
                mendaftar layanan online. Contoh penyedia: Gmail, Yahoo Mail, Outlook.
              </p>
            </div>
            <div className="rounded-lg bg-muted p-4">
              <h3 className="font-semibold text-foreground">Email Bisnis</h3>
              <p className="mt-1 text-sm">
                Digunakan untuk keperluan profesional dan biasanya menggunakan nama domain perusahaan,
                contoh: <code className="rounded bg-background px-1">admin@perusahaan.co.id</code>.
              </p>
            </div>
          </div>
        </Section>

        <Section title="Kelebihan dan Kekurangan Email">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-border p-4">
              <h3 className="font-semibold text-foreground">Kelebihan</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Cepat dan dapat menjangkau seluruh dunia.</li>
                <li>Gratis untuk layanan email umum.</li>
                <li>Dapat mengirim file lampiran.</li>
                <li>Pesan tersimpan dan dapat diakses kapan saja.</li>
                <li>Ramah lingkungan (paperless).</li>
              </ul>
            </div>
            <div className="rounded-lg border border-border p-4">
              <h3 className="font-semibold text-foreground">Kekurangan</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Membutuhkan koneksi internet.</li>
                <li>Rawan spam dan email phishing.</li>
                <li>Berisiko terkena virus dari lampiran.</li>
                <li>Pesan bisa terlewat jika jarang dicek.</li>
                <li>Akun bisa diretas jika password lemah.</li>
              </ul>
            </div>
          </div>
        </Section>
      </div>
    </div>
  );
}
