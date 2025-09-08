import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans">
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-brand-700/10 via-brand-600/10 to-transparent">
        <div className="max-w-6xl mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-700/20 px-3 py-1 text-xs text-brand-800 bg-brand-700/10">
              Building Better, Brick by Brick
            </div>
            <h1 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight">
              Bricks Production
            </h1>
            <p className="mt-3 text-lg md:text-xl text-foreground/80">
              Strong Foundations, Lasting Trust
            </p>
            <p className="mt-4 text-foreground/80">
              Quality bricks, expert labor, and reliable import-export services for modern construction needs.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="inline-flex items-center h-12 px-6 rounded-md bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium">
                Get Quote
              </Link>
              <Link href="/services" className="inline-flex items-center h-12 px-6 rounded-md border border-foreground/15 hover:bg-foreground/5 text-sm font-medium">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16 grid gap-6">
        <h2 className="text-2xl font-semibold">About Us</h2>
        <p className="text-foreground/80 max-w-3xl">
          We manufacture high-strength clay and fly ash bricks, provide skilled labor
          maintenance, and handle global import-export operations with a commitment to
          timely delivery and quality.
        </p>
        <div>
          <Link href="/about" className="text-sm font-medium underline">
            Read More
          </Link>
        </div>
      </section>

      <section className="bg-muted/60 dark:bg-white/[.03]">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-2xl font-semibold mb-8">Products & Services</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-black/[.06] dark:border-white/[.08] p-6 bg-background hover:shadow-sm transition-shadow">
              <div className="text-3xl">🧱</div>
              <div className="mt-3 font-medium">Bricks Manufacturing</div>
              <p className="text-sm text-foreground/70 mt-2">
                Durable clay and fly-ash bricks with strict quality checks and bulk supply.
              </p>
            </div>
            <div className="rounded-xl border border-black/[.06] dark:border-white/[.08] p-6 bg-background hover:shadow-sm transition-shadow">
              <div className="text-3xl">🌍</div>
              <div className="mt-3 font-medium">Import & Export</div>
              <p className="text-sm text-foreground/70 mt-2">
                International sourcing and logistics for construction materials with compliance.
              </p>
            </div>
            <div className="rounded-xl border border-black/[.06] dark:border-white/[.08] p-6 bg-background hover:shadow-sm transition-shadow">
              <div className="text-3xl">👷</div>
              <div className="mt-3 font-medium">Labor Maintenance</div>
              <p className="text-sm text-foreground/70 mt-2">
                Skilled workforce management for projects, on-site support, and safety.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-semibold mb-6">Projects / Portfolio</h2>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="rounded-lg overflow-hidden border border-black/[.06] dark:border-white/[.08]">
              <div className="aspect-[4/3] bg-black/5 dark:bg-white/5" />
              <div className="p-3 text-sm">Project {i} – High quality brickwork</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-muted/60 dark:bg-white/[.03]">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold">Ready to build with us?</h2>
              <p className="text-foreground/80">Contact us via WhatsApp or phone, or request a quote.</p>
            </div>
            <div className="flex gap-3">
              <a href="#" className="inline-flex items-center h-11 px-5 rounded-md border border-foreground/20 hover:bg-foreground/5 text-sm font-medium">WhatsApp</a>
              <a href="tel:+919999999999" className="inline-flex items-center h-11 px-5 rounded-md border border-foreground/20 hover:bg-foreground/5 text-sm font-medium">Call</a>
              <Link href="/contact" className="inline-flex items-center h-11 px-5 rounded-md bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium">Request a Quote</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
