import ExperienceTimeline from "@/components/ExperienceTimeline";
import HeroStage from "@/components/HeroStage";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

function PlaceholderSection({
  id,
  title,
}: {
  id: string;
  title: string;
}) {
  return (
    <section
      id={id}
      className="relative flex min-h-[50vh] items-center justify-center overflow-hidden px-6 py-24"
    >
      <div className="page-bg pointer-events-none absolute inset-0" />

      <div className="liquid-glass relative z-10 rounded-3xl px-12 py-10 text-center">
        <p className="font-mono text-xs tracking-[0.35em] text-[#94a3b8] uppercase">
          {title}
        </p>
        <h2 className="mt-4 font-display text-4xl font-light tracking-tight text-[#243246]">
          Coming soon
        </h2>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <SmoothScrollProvider>
      <main className="relative overflow-x-hidden">
        <HeroStage />
        <ExperienceTimeline />
        <PlaceholderSection id="projects" title="Projects" />
        <PlaceholderSection id="social" title="Social" />
      </main>
    </SmoothScrollProvider>
  );
}
