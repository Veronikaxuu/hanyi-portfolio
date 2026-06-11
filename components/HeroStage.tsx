"use client";

import { useState } from "react";
import Hero from "./Hero";
import ProjectsPanel from "./ProjectsPanel";

type Panel = "home" | "projects";

export default function HeroStage() {
  const [currentPanel, setCurrentPanel] = useState<Panel>("home");

  return (
    <div className="hero-stage-viewport w-full overflow-x-hidden">
      <div
        className="hero-stage-track flex"
        style={{
          width: "200vw",
          transform:
            currentPanel === "home" ? "translateX(0)" : "translateX(-100vw)",
          transition: "transform 800ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <div className="w-screen shrink-0">
          <Hero onExploreProjects={() => setCurrentPanel("projects")} />
        </div>

        <div className="w-screen shrink-0">
          <ProjectsPanel onBack={() => setCurrentPanel("home")} />
        </div>
      </div>
    </div>
  );
}
