import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/kontak")({
  head: () => ({
    meta: [
      { title: "Kontak" },
      { name: "description", content: "Hubungi kami melalui form kontak." },
    ],
  }),
  component: KontakPage,
});

type Errors = Partial<Record<"nama" | "email" | "pesan", string>>;

function KontakPage() {
  const [form, setForm] = useState({ nama: "", email: "", pesan: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [terkirim, setTerkirim] = useState<"idle" | "sending" | "success" | "error">("idle");

  const validate = (): Errors => {
    const e: Errors = {};
    const nama = form.nama.trim();
    const email = form.email.trim();
    const pesan = form.pesan.trim();

    if (!nama) e.nama = "Nama tidak boleh kosong.";
    else if (nama.length > 100) e.nama = "Nama maksimal 100 karakter.";

    if (!email) e.email = "Email tidak boleh kosong.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Format email tidak valid.";
    else if (email.length > 255) e.email = "Email maksimal 255 karakter.";

    if (!pesan) e.pesan = "Pesan tidak boleh kosong.";
    else if (pesan.length > 1000) e.pesan = "Pesan maksimal 1000 karakter.";

    return e;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);

    if (Object.keys(err).length === 0) {
      setTerkirim("sending");
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
            name: form.nama,
            email: form.email,
            message: form.pesan,
          }),
        });
        const data = await response.json();
        if (data.success) {
          setTerkirim("success");
          setForm({ nama: "", email: "", pesan: "" });
          setTimeout(() => setTerkirim("idle"), 6000);
        } else {
          setTerkirim("error");
        }
      } catch {
        setTerkirim("error");
      }
    }
  };

  const inputBase = "w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <header className="mb-8">
        <p className="text-sm font-medium uppercase tracking-wider text-primary">Hubungi Kami</p>
        <h1 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">Form Kontak</h1>
        <p className="mt-2 text-muted-foreground">
          Silakan kirim pertanyaan, saran, atau tanggapan Anda melalui form di bawah ini.
        </p>
      </header>

      {terkirim === "success" && (
        <div className="mb-6 rounded-lg border border-chart-2/40 bg-chart-2/10 p-4 text-sm text-foreground">
          ✓ Pesan Anda berhasil dikirim. Terima kasih!
        </div>
      )}

      {terkirim === "error" && (
        <div className="mb-6 rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
          ✕ Terjadi kesalahan saat mengirim pesan. Silakan coba lagi nanti.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-xl border border-border bg-card p-6">
        <div>
          <label htmlFor="nama" className="mb-1.5 block text-sm font-medium text-card-foreground">Nama</label>
          <input
            id="nama"
            type="text"
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
            placeholder="Masukkan nama lengkap"
            maxLength={100}
            className={`${inputBase} ${errors.nama ? "border-destructive" : "border-input"}`}
          />
          {errors.nama && <p className="mt-1 text-xs text-destructive">{errors.nama}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-card-foreground">Email</label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="contoh@email.com"
            maxLength={255}
            className={`${inputBase} ${errors.email ? "border-destructive" : "border-input"}`}
          />
          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="pesan" className="mb-1.5 block text-sm font-medium text-card-foreground">Pesan</label>
          <textarea
            id="pesan"
            rows={5}
            value={form.pesan}
            onChange={(e) => setForm({ ...form, pesan: e.target.value })}
            placeholder="Tuliskan pesan Anda di sini..."
            maxLength={1000}
            className={`${inputBase} resize-y ${errors.pesan ? "border-destructive" : "border-input"}`}
          />
          <div className="mt-1 flex items-center justify-between">
            {errors.pesan ? (
              <p className="text-xs text-destructive">{errors.pesan}</p>
            ) : (
              <span className="text-xs text-muted-foreground">Maksimal 1000 karakter</span>
            )}
            <span className="text-xs text-muted-foreground">{form.pesan.length}/1000</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={terkirim === "sending"}
          className="w-full rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
        >
          {terkirim === "sending" ? "Mengirim..." : "Kirim Pesan"}
        </button>
      </form>
    </div>
  );
}
