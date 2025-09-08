export const metadata = {
  title: "Products & Services | Bricks Production",
};

export default function ServicesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-semibold mb-4">Products & Services</h1>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-lg border border-black/[.06] dark:border-white/[.08] p-6 bg-background">
          <div className="text-3xl">🧱</div>
          <div className="mt-3 font-medium">Bricks Manufacturing</div>
          <p className="text-sm text-foreground/70 mt-2">
            Clay and fly-ash bricks with customizable sizes and bulk delivery.
          </p>
        </div>
        <div className="rounded-lg border border-black/[.06] dark:border-white/[.08] p-6 bg-background">
          <div className="text-3xl">🌍</div>
          <div className="mt-3 font-medium">Import & Export</div>
          <p className="text-sm text-foreground/70 mt-2">
            Global sourcing and shipping for construction materials and tools.
          </p>
        </div>
        <div className="rounded-lg border border-black/[.06] dark:border-white/[.08] p-6 bg-background">
          <div className="text-3xl">👷</div>
          <div className="mt-3 font-medium">Labor Maintenance</div>
          <p className="text-sm text-foreground/70 mt-2">
            Skilled labor deployment, on-site supervision, and safety compliance.
          </p>
        </div>
      </div>
    </div>
  );
}


