import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ip-address")({
  head: () => ({
    meta: [
      { title: "Materi IP Address" },
      { name: "description", content: "Pengertian, fungsi, dan jenis-jenis IP Address (IPv4, IPv6, Public, Private)." },
    ],
  }),
  component: IpAddressPage,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-card p-6">
      <h2 className="text-xl font-semibold text-card-foreground">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

function IpAddressPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <header className="mb-8">
        <p className="text-sm font-medium uppercase tracking-wider text-primary">Materi 1</p>
        <h1 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">IP Address</h1>
        <p className="mt-2 text-muted-foreground">Alamat identitas perangkat di dalam jaringan komputer.</p>
      </header>

      <div className="space-y-6">
        <Section title="Pengertian IP Address">
          <p>
            <strong>IP Address (Internet Protocol Address)</strong> adalah deretan angka unik yang
            diberikan kepada setiap perangkat (komputer, smartphone, server, router) yang terhubung
            ke jaringan komputer. IP Address berfungsi sebagai alamat identitas agar perangkat
            dapat dikenali dan saling berkomunikasi dalam jaringan.
          </p>
        </Section>

        <Section title="Fungsi IP Address">
          <ul className="list-disc space-y-1 pl-5">
            <li>Sebagai identitas (alamat) sebuah perangkat dalam jaringan.</li>
            <li>Sebagai alat komunikasi antar perangkat melalui internet.</li>
            <li>Mengarahkan pengiriman data (routing) ke tujuan yang tepat.</li>
            <li>Memudahkan administrator jaringan dalam mengelola perangkat.</li>
          </ul>
        </Section>

        <Section title="Jenis-jenis IP Address">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg bg-muted p-4">
              <h3 className="font-semibold text-foreground">IPv4</h3>
              <p className="mt-1 text-sm">
                Terdiri dari 32 bit, dibagi menjadi 4 oktet (0–255) yang dipisahkan dengan titik.
                Contoh: <code className="rounded bg-background px-1.5 py-0.5">192.168.1.1</code>
              </p>
            </div>
            <div className="rounded-lg bg-muted p-4">
              <h3 className="font-semibold text-foreground">IPv6</h3>
              <p className="mt-1 text-sm">
                Terdiri dari 128 bit dalam format heksadesimal, dipisahkan titik dua. Contoh:{" "}
                <code className="rounded bg-background px-1.5 py-0.5">2001:0db8:85a3::8a2e:0370:7334</code>
              </p>
            </div>
            <div className="rounded-lg bg-muted p-4">
              <h3 className="font-semibold text-foreground">Public IP</h3>
              <p className="mt-1 text-sm">
                IP yang dapat diakses langsung melalui internet. Diberikan oleh ISP dan bersifat unik
                secara global. Contoh: <code className="rounded bg-background px-1.5 py-0.5">114.124.150.20</code>
              </p>
            </div>
            <div className="rounded-lg bg-muted p-4">
              <h3 className="font-semibold text-foreground">Private IP</h3>
              <p className="mt-1 text-sm">
                IP yang digunakan dalam jaringan lokal (LAN) dan tidak dapat diakses langsung dari
                internet. Contoh: <code className="rounded bg-background px-1.5 py-0.5">192.168.0.10</code>
              </p>
            </div>
          </div>
        </Section>

        <Section title="Contoh Format IP Address">
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead className="bg-muted text-foreground">
                <tr>
                  <th className="px-4 py-2 text-left">Jenis</th>
                  <th className="px-4 py-2 text-left">Contoh</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr><td className="px-4 py-2">IPv4</td><td className="px-4 py-2 font-mono">192.168.1.1</td></tr>
                <tr><td className="px-4 py-2">IPv4</td><td className="px-4 py-2 font-mono">10.0.0.25</td></tr>
                <tr><td className="px-4 py-2">IPv6</td><td className="px-4 py-2 font-mono">fe80::1ff:fe23:4567:890a</td></tr>
                <tr><td className="px-4 py-2">Public IP</td><td className="px-4 py-2 font-mono">8.8.8.8</td></tr>
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="Ilustrasi Jaringan Komputer">
          <div className="rounded-lg border border-border bg-muted p-6">
            <svg viewBox="0 0 600 240" className="mx-auto h-auto w-full max-w-2xl" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <style>{`.node{fill:var(--card);stroke:var(--primary);stroke-width:2}.lbl{font:12px sans-serif;fill:var(--foreground)}.ip{font:10px monospace;fill:var(--muted-foreground)}.line{stroke:var(--primary);stroke-width:2;stroke-dasharray:4 4}`}</style>
              </defs>
              <circle cx="300" cy="120" r="40" className="node" />
              <text x="300" y="118" textAnchor="middle" className="lbl">Router</text>
              <text x="300" y="134" textAnchor="middle" className="ip">192.168.1.1</text>

              <rect x="40" y="40" width="100" height="50" rx="6" className="node" />
              <text x="90" y="62" textAnchor="middle" className="lbl">PC 1</text>
              <text x="90" y="78" textAnchor="middle" className="ip">192.168.1.10</text>

              <rect x="460" y="40" width="100" height="50" rx="6" className="node" />
              <text x="510" y="62" textAnchor="middle" className="lbl">Laptop</text>
              <text x="510" y="78" textAnchor="middle" className="ip">192.168.1.11</text>

              <rect x="40" y="170" width="100" height="50" rx="6" className="node" />
              <text x="90" y="192" textAnchor="middle" className="lbl">HP</text>
              <text x="90" y="208" textAnchor="middle" className="ip">192.168.1.12</text>

              <rect x="460" y="170" width="100" height="50" rx="6" className="node" />
              <text x="510" y="192" textAnchor="middle" className="lbl">Server</text>
              <text x="510" y="208" textAnchor="middle" className="ip">8.8.8.8</text>

              <line x1="140" y1="65" x2="260" y2="120" className="line" />
              <line x1="460" y1="65" x2="340" y2="120" className="line" />
              <line x1="140" y1="195" x2="260" y2="120" className="line" />
              <line x1="460" y1="195" x2="340" y2="120" className="line" />
            </svg>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Ilustrasi: perangkat dalam satu jaringan terhubung melalui router, masing-masing memiliki IP Address unik.
            </p>
          </div>
        </Section>
      </div>
    </div>
  );
}
