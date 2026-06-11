import ImageCarouselPanel from "./ImageCarouselPanel";
import ProfilePanel from "./ProfilePanel";

interface HeroProps {
  onExploreProjects?: () => void;
}

export default function Hero({ onExploreProjects }: HeroProps) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <div className="page-bg pointer-events-none absolute inset-0" />

      <div className="relative z-10 grid min-h-screen grid-cols-1 md:grid-cols-[2fr_3fr]">
        <div className="order-1 md:border-r md:border-white/50">
          <ImageCarouselPanel />
        </div>
        <div className="order-2">
          <ProfilePanel onExploreProjects={onExploreProjects} />
        </div>
      </div>
    </section>
  );
}
