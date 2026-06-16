import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/simulasi")({
  head: () => ({
    meta: [
      { title: "Simulasi & Penerapan" },
      { name: "description", content: "Cara mengetahui IP Address, membuat akun email, dan mengirim email." },
    ],
  }),
  component: SimulasiPage,
});

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
        {n}
      </span>
      <div className="text-sm leading-relaxed text-muted-foreground">{children}</div>
    </li>
  );
}

function SimulasiPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <header className="mb-8">
        <p className="text-sm font-medium uppercase tracking-wider text-primary">Penerapan</p>
        <h1 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">Simulasi & Penerapan</h1>
        <p className="mt-2 text-muted-foreground">Langkah praktis menggunakan IP Address dan Email.</p>
      </header>

      <div className="space-y-6">
        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold text-card-foreground">1. Cara Mengetahui IP Address Komputer</h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-foreground">Pada Windows</h3>
              <ol className="mt-2 space-y-3">
                <Step n={1}>Buka menu <strong>Start</strong>, ketik <code className="rounded bg-muted px-1">cmd</code>, lalu tekan <kbd>Enter</kbd>.</Step>
                <Step n={2}>Pada jendela Command Prompt, ketik perintah:
                  <pre className="mt-1 rounded bg-muted p-2 font-mono text-xs">ipconfig</pre>
                </Step>
                <Step n={3}>Tekan <kbd>Enter</kbd>. IP Address komputer akan tampil pada baris <em>IPv4 Address</em>.</Step>
              </ol>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Melalui Browser (Public IP)</h3>
              <ol className="mt-2 space-y-3">
                <Step n={1}>Buka browser (Chrome, Firefox, dll).</Step>
                <Step n={2}>Kunjungi situs <code className="rounded bg-muted px-1">whatismyipaddress.com</code> atau ketik <em>"what is my ip"</em> di Google.</Step>
                <Step n={3}>Alamat Public IP akan ditampilkan secara otomatis.</Step>
              </ol>
            </div>
          </div>
          <div className="mt-5 rounded-lg border border-border bg-muted p-4 font-mono text-xs">
            <div className="text-muted-foreground">C:\Users\Mahasiswa&gt; ipconfig</div>
            <div className="mt-2 text-foreground">Wireless LAN adapter Wi-Fi:</div>
            <div className="pl-3 text-muted-foreground">
              IPv4 Address . . . . . . . . . . : <span className="text-primary">192.168.1.10</span><br />
              Subnet Mask . . . . . . . . . . . : 255.255.255.0<br />
              Default Gateway . . . . . . . . . : 192.168.1.1
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold text-card-foreground">2. Cara Membuat Akun Email (Gmail)</h2>
          <ol className="mt-4 space-y-3">
            <Step n={1}>Buka browser dan kunjungi <code className="rounded bg-muted px-1">https://accounts.google.com/signup</code>.</Step>
            <Step n={2}>Isi formulir: <strong>Nama depan</strong>, <strong>Nama belakang</strong>, lalu klik <em>Berikutnya</em>.</Step>
            <Step n={3}>Masukkan <strong>tanggal lahir</strong> dan <strong>jenis kelamin</strong>.</Step>
            <Step n={4}>Pilih nama pengguna (username) yang ingin digunakan, contoh: <code className="rounded bg-muted px-1">budi.santoso2025</code>.</Step>
            <Step n={5}>Buat <strong>password</strong> yang kuat (minimal 8 karakter, kombinasi huruf, angka, simbol).</Step>
            <Step n={6}>Verifikasi nomor telepon (opsional), lalu setujui <em>Persyaratan Layanan</em>.</Step>
            <Step n={7}>Akun email selesai dibuat. Contoh: <code className="rounded bg-muted px-1">budi.santoso2025@gmail.com</code></Step>
          </ol>
        </section>

        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold text-card-foreground">3. Langkah Mengirim Email</h2>
          <ol className="mt-4 space-y-3">
            <Step n={1}>Login ke <code className="rounded bg-muted px-1">https://mail.google.com</code> menggunakan akun Gmail.</Step>
            <Step n={2}>Klik tombol <strong>Tulis</strong> (Compose) di pojok kiri atas.</Step>
            <Step n={3}>Pada kolom <strong>Kepada (To)</strong>, isi alamat email tujuan, contoh: <code className="rounded bg-muted px-1">dosen@kampus.ac.id</code></Step>
            <Step n={4}>Isi kolom <strong>Subjek</strong> dengan judul pesan, misalnya: "Tugas Website IP & Email".</Step>
            <Step n={5}>Tulis isi pesan pada area pesan. Tambahkan lampiran (jika perlu) dengan ikon penjepit kertas.</Step>
            <Step n={6}>Klik tombol <strong>Kirim</strong>. Email berhasil terkirim.</Step>
          </ol>

          <div className="mt-5 overflow-hidden rounded-lg border border-border">
            <div className="flex items-center gap-2 border-b border-border bg-muted px-4 py-2 text-xs text-muted-foreground">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive" />
              <span className="h-2.5 w-2.5 rounded-full bg-chart-4" />
              <span className="h-2.5 w-2.5 rounded-full bg-chart-2" />
              <span className="ml-2 font-medium">Pesan Baru</span>
            </div>
            <div className="space-y-2 p-4 text-sm">
              <div className="border-b border-border pb-2"><span className="text-muted-foreground">Kepada:</span> dosen@kampus.ac.id</div>
              <div className="border-b border-border pb-2"><span className="text-muted-foreground">Subjek:</span> Tugas Website IP & Email</div>
              <div className="pt-2 text-muted-foreground">
                Selamat siang Bapak/Ibu,<br />
                Bersama email ini saya mengirimkan tugas website pembelajaran IP Address dan Email.<br /><br />
                Terima kasih.
              </div>
              <div className="pt-3">
                <button className="rounded-md bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground">Kirim</button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
