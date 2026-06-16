import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Beranda — Pembelajaran IP Address & Email" },
      { name: "description", content: "Website pembelajaran IP Address dan Email untuk tugas mata kuliah." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <section className="rounded-2xl bg-gradient-to-br from-primary/10 via-background to-accent p-8 md:p-12">
        <p className="text-sm font-medium uppercase tracking-wider text-primary">Tugas Pembelajaran</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
          Mengenal IP Address & Email
        </h1>
        <p className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
          Website ini dibuat untuk membantu memahami konsep dasar <strong>IP Address</strong> sebagai
          alamat identitas perangkat dalam jaringan, dan <strong>Email</strong> sebagai sarana
          komunikasi digital modern.
        </p>

        <div className="mt-6 inline-flex flex-col gap-1 rounded-lg border border-border bg-card p-4 text-sm text-card-foreground">
          <span><strong>Nama:</strong> Arya Ramadhan</span>
          <span><strong>NIM:</strong> 2522105023</span>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/ip-address" className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Mulai Belajar
          </Link>
          <Link to="/kuis" className="rounded-md border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:bg-accent">
            Coba Kuis
          </Link>
        </div>
      </section>

      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <article className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold text-card-foreground">Apa itu IP Address?</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            IP Address (Internet Protocol Address) adalah deretan angka unik yang berfungsi sebagai
            identitas sebuah perangkat dalam jaringan komputer, sehingga perangkat dapat saling
            berkomunikasi dan bertukar data melalui internet.
          </p>
          <Link to="/ip-address" className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
            Pelajari materi IP Address →
          </Link>
        </article>

        <article className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold text-card-foreground">Apa itu Email?</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Email (Electronic Mail) adalah surat elektronik yang dikirim dan diterima melalui jaringan
            internet. Email digunakan untuk berkomunikasi secara cepat, baik untuk keperluan pribadi
            maupun bisnis.
          </p>
          <Link to="/email" className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
            Pelajari materi Email →
          </Link>
        </article>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-foreground">Navigasi Halaman</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { to: "/ip-address" as const, title: "Materi IP Address", desc: "Pengertian, fungsi, dan jenis-jenis IP." },
            { to: "/email" as const, title: "Materi Email", desc: "Pengertian, struktur, dan jenis email." },
            { to: "/simulasi" as const, title: "Simulasi / Penerapan", desc: "Cara cek IP & menggunakan email." },
            { to: "/kuis" as const, title: "Kuis Interaktif", desc: "Uji pemahaman dengan 5 soal." },
            { to: "/kontak" as const, title: "Kontak", desc: "Form kontak untuk pertanyaan." },
          ].map((c) => (
            <Link key={c.to} to={c.to} className="block rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary hover:bg-accent">
              <h3 className="font-semibold text-card-foreground">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
