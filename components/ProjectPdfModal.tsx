"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ExternalLink, X } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

interface ProjectPdfModalProps {
  item: ProjectItem;
  onClose: () => void;
}

export default function ProjectPdfModal({ item, onClose }: ProjectPdfModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  if (!item.pdf || !mounted) return null;

  return createPortal(
    <div
      className="project-pdf-modal-overlay fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-pdf-modal-title"
      onClick={onClose}
    >
      <div
        className="project-pdf-modal flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="project-pdf-modal__header">
          <h3
            id="project-pdf-modal-title"
            className="project-pdf-modal__title"
          >
            {item.title}
          </h3>

          <div className="project-pdf-modal__actions">
            <a
              href={item.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="project-pdf-modal__open-link"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open PDF in new tab
            </a>

            <button
              type="button"
              onClick={onClose}
              className="project-pdf-modal__close"
              aria-label="Close PDF preview"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="project-pdf-modal__viewer">
          <iframe
            src={item.pdf}
            title={item.title}
            className="project-pdf-modal__iframe"
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}
