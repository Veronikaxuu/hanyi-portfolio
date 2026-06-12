"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { projectItems, type ProjectItem } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import ProjectPdfModal from "./ProjectPdfModal";

interface ProjectsPanelProps {
  onBack: () => void;
}

export default function ProjectsPanel({ onBack }: ProjectsPanelProps) {
  const [selectedPdf, setSelectedPdf] = useState<ProjectItem | null>(null);

  return (
    <section className="relative min-h-screen w-full overflow-y-auto overflow-x-hidden">
      <div className="page-bg pointer-events-none fixed inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-8 pb-14 pt-8 md:px-12 md:pt-10 lg:px-16 xl:px-20">
        <button
          type="button"
          onClick={onBack}
          className="liquid-glass inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide text-[#243246] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/80 hover:shadow-[0_24px_70px_rgba(30,45,60,0.10)]"
        >
          <ArrowLeft className="h-4 w-4 text-[#2f6fed]/75" />
          Back to Home
        </button>

        <div className="project-cards-grid mt-8 md:mt-10">
          {projectItems.map((item) => (
            <ProjectCard
              key={item.title}
              item={item}
              onPdfSelect={setSelectedPdf}
            />
          ))}
        </div>
      </div>

      {selectedPdf && (
        <ProjectPdfModal
          item={selectedPdf}
          onClose={() => setSelectedPdf(null)}
        />
      )}
    </section>
  );
}
