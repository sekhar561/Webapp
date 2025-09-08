export const metadata = {
  title: "Projects / Portfolio | Bricks Production",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-semibold mb-6">Projects / Portfolio</h1>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="rounded-lg overflow-hidden border border-black/[.06] dark:border-white/[.08]">
            <div className="aspect-[4/3] bg-black/5 dark:bg-white/5" />
            <div className="p-3 text-sm">Project {i} – Brickwork excellence</div>
          </div>
        ))}
      </div>
    </div>
  );
}


