import ExperienceTimeline from "@/components/ExperienceTimeline";
import HeroStage from "@/components/HeroStage";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <main className="relative overflow-x-hidden">
        <HeroStage />
        <ExperienceTimeline />
      </main>
    </SmoothScrollProvider>
  );
}
