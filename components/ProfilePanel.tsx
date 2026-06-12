"use client";

import { ArrowDown, FolderOpen, Share2 } from "lucide-react";
import { scrollToSection } from "@/lib/lenis-instance";

const contactIcons = [
  {
    icon: "📱",
    label: "Phone",
    value: "(+86)15657062628",
  },
  {
    icon: "🌍",
    label: "WeChat",
    value: "Hanyixu0110",
  },
  {
    icon: "📮",
    label: "Email",
    value: "3543960793@qq.com",
  },
  {
    icon: "🍠",
    label: "RedNote",
    value: "1156840627",
  },
];

interface ProfilePanelProps {
  onExploreProjects?: () => void;
}

export default function ProfilePanel({ onExploreProjects }: ProfilePanelProps) {
  return (
    <div className="relative flex h-full min-h-[50vh] flex-col justify-center px-8 py-14 md:min-h-screen md:px-12 lg:px-16 xl:px-20">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-bl from-white/25 via-transparent to-[#eef4f6]/35" />

      <div className="relative z-10 max-w-xl">
        <p className="mb-8 font-mono text-xs tracking-[0.35em] text-[#94a3b8] uppercase">
          Portfolio
        </p>

        <h1 className="hero-title">
          <span className="intro-line">Hi, I&apos;m</span>
          <span className="name-line">
            Hannie Xu<span className="text-[#2f6fed]">.</span>
          </span>
        </h1>

        <div className="hero-slogan mt-6 md:mt-7">
          <p className="slogan-en hero-slogan-reveal">
            A language learner, AI explorer, and content creator building product
            stories.
          </p>
          <p className="slogan-cn hero-slogan-reveal hero-slogan-reveal-delay">
            以外语学习者、AI 探索者与内容创作者的视角，构建产品故事。
          </p>
        </div>

        <div className="hero-contact-icons mt-8 md:mt-10">
          {contactIcons.map(({ icon, label, value }) => (
            <div
              key={label}
              className="contact-item group relative shrink-0 overflow-visible"
            >
              <button
                type="button"
                className="contact-icon-btn"
                aria-label={label}
              >
                <span className="contact-icon-btn__icon" aria-hidden="true">
                  {icon}
                </span>
              </button>

              <div className="contact-tooltip" role="tooltip" aria-hidden="true">
                {value}
                <span className="contact-tooltip__arrow" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap md:mt-12">
          <button
            type="button"
            onClick={() => scrollToSection("experience")}
            className="group hero-action-button inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-medium tracking-wide"
          >
            <ArrowDown className="hero-action-button__icon h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            探索我的经历
          </button>

          <button
            type="button"
            onClick={() => onExploreProjects?.()}
            className="hero-action-button inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide"
          >
            <FolderOpen className="hero-action-button__icon h-4 w-4" />
            探索我的项目
          </button>

          <a
            href="https://xhslink.com/m/4GYYXa1Plqk"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="我在小红书收获了13.6K次赞与收藏，来看看我的主页"
            className="hero-action-button inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide no-underline"
          >
            <Share2 className="hero-action-button__icon h-4 w-4" />
            探索我的社媒
          </a>
        </div>
      </div>
    </div>
  );
}
