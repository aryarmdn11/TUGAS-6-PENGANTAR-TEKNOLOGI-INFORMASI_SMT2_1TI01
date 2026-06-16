import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/kuis")({
  head: () => ({
    meta: [
      { title: "Kuis IP Address & Email" },
      { name: "description", content: "Uji pemahamanmu tentang IP Address dan Email dengan 5 soal pilihan ganda." },
    ],
  }),
  component: KuisPage,
});

type Soal = {
  pertanyaan: string;
  pilihan: string[];
  jawaban: number;
  pembahasan: string;
};

const soalList: Soal[] = [
  {
    pertanyaan: "Apa kepanjangan dari IP pada IP Address?",
    pilihan: ["Internal Protocol", "Internet Protocol", "Internet Process", "Identity Protocol"],
    jawaban: 1,
    pembahasan: "IP adalah Internet Protocol, protokol komunikasi yang digunakan di jaringan internet.",
  },
  {
    pertanyaan: "Manakah contoh penulisan alamat IPv4 yang benar?",
    pilihan: ["192.168.1.300", "256.0.0.1", "192.168.1.10", "1921.68.1.1"],
    jawaban: 2,
    pembahasan: "IPv4 terdiri dari 4 oktet dengan nilai 0–255. 192.168.1.10 adalah format valid.",
  },
  {
    pertanyaan: "IP Address yang hanya digunakan dalam jaringan lokal disebut...",
    pilihan: ["Public IP", "Private IP", "Static IP", "Dynamic IP"],
    jawaban: 1,
    pembahasan: "Private IP digunakan di jaringan lokal (LAN) dan tidak dapat diakses langsung dari internet.",
  },
  {
    pertanyaan: "Bagian setelah tanda @ pada alamat email disebut...",
    pilihan: ["Username", "Password", "Domain", "Subjek"],
    jawaban: 2,
    pembahasan: "Setelah tanda @ adalah nama domain penyedia layanan email, seperti gmail.com.",
  },
  {
    pertanyaan: "Manakah berikut ini yang merupakan fungsi utama email?",
    pilihan: [
      "Membuat jaringan internet sendiri",
      "Mengirim dan menerima pesan elektronik",
      "Mengatur IP Address komputer",
      "Mempercepat koneksi internet",
    ],
    jawaban: 1,
    pembahasan: "Email berfungsi sebagai sarana mengirim dan menerima pesan elektronik melalui internet.",
  },
];

function KuisPage() {
  const [jawaban, setJawaban] = useState<(number | null)[]>(() => soalList.map(() => null));
  const [submitted, setSubmitted] = useState(false);

  const skor = useMemo<number>(
    () => jawaban.reduce<number>((acc, j, i) => (j === soalList[i].jawaban ? acc + 1 : acc), 0),
    [jawaban],
  );

  const semuaTerisi = jawaban.every((j) => j !== null);
  const persen = Math.round((skor / soalList.length) * 100);

  const handlePilih = (soalIdx: number, pilihanIdx: number) => {
    if (submitted) return;
    setJawaban((prev) => prev.map((v, i) => (i === soalIdx ? pilihanIdx : v)));
  };

  const handleSubmit = () => {
    if (!semuaTerisi) return;
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setJawaban(soalList.map(() => null));
    setSubmitted(false);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <header className="mb-8">
        <p className="text-sm font-medium uppercase tracking-wider text-primary">Evaluasi</p>
        <h1 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">Kuis IP Address & Email</h1>
        <p className="mt-2 text-muted-foreground">Pilih jawaban yang benar pada setiap soal, lalu klik <em>Lihat Skor</em>.</p>
      </header>

      {submitted && (
        <div className="mb-8 rounded-2xl border border-border bg-gradient-to-br from-primary/15 to-accent p-6 text-center">
          <p className="text-sm font-medium text-muted-foreground">Skor Anda</p>
          <p className="mt-2 text-5xl font-bold text-foreground">
            {skor}<span className="text-2xl text-muted-foreground"> / {soalList.length}</span>
          </p>
          <p className="mt-1 text-lg font-semibold text-primary">{persen}%</p>
          <p className="mt-3 text-sm text-muted-foreground">
            {persen === 100 && "Luar biasa! Jawaban Anda sempurna."}
            {persen >= 60 && persen < 100 && "Bagus! Pertahankan dan pelajari kembali yang salah."}
            {persen < 60 && "Tetap semangat! Pelajari kembali materi IP Address dan Email."}
          </p>
          <button
            onClick={handleReset}
            className="mt-4 rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Ulangi Kuis
          </button>
        </div>
      )}

      <div className="space-y-5">
        {soalList.map((soal, i) => {
          const dipilih = jawaban[i];
          return (
            <div key={i} className="rounded-xl border border-border bg-card p-5">
              <p className="text-sm font-medium text-muted-foreground">Soal {i + 1} dari {soalList.length}</p>
              <h2 className="mt-1 text-base font-semibold text-card-foreground">{soal.pertanyaan}</h2>

              <div className="mt-4 space-y-2">
                {soal.pilihan.map((p, idx) => {
                  const isPilih = dipilih === idx;
                  const isBenar = idx === soal.jawaban;
                  let cls = "border-border bg-background hover:bg-accent";
                  if (submitted) {
                    if (isBenar) cls = "border-chart-2 bg-chart-2/10";
                    else if (isPilih) cls = "border-destructive bg-destructive/10";
                  } else if (isPilih) {
                    cls = "border-primary bg-primary/10";
                  }
                  return (
                    <label
                      key={idx}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-2.5 text-sm transition-colors ${cls}`}
                    >
                      <input
                        type="radio"
                        name={`soal-${i}`}
                        className="h-4 w-4 accent-primary"
                        checked={isPilih}
                        onChange={() => handlePilih(i, idx)}
                        disabled={submitted}
                      />
                      <span className="text-foreground">{p}</span>
                    </label>
                  );
                })}
              </div>

              {submitted && (
                <p className="mt-3 rounded-md bg-muted p-3 text-xs text-muted-foreground">
                  <strong className="text-foreground">Pembahasan:</strong> {soal.pembahasan}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="mt-8 flex flex-col items-center gap-2">
          <button
            onClick={handleSubmit}
            disabled={!semuaTerisi}
            className="rounded-md bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Lihat Skor
          </button>
          {!semuaTerisi && (
            <p className="text-xs text-muted-foreground">
              Jawab semua soal terlebih dahulu ({jawaban.filter((j) => j !== null).length}/{soalList.length} terjawab)
            </p>
          )}
        </div>
      )}
    </div>
  );
}
