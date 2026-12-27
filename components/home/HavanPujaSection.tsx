"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { HAVAN_PUJA_DATA } from "@/data/havanPujaContent";
import HavanIntroPart from "@/components/home/HavanIntroPart";
import HavanTypesStage from "@/components/home/HavanTypesStage";

export default function HavanPujaSection() {
  const { lang } = useLanguage();
  const data = HAVAN_PUJA_DATA[lang];
  const [activeRitualId, setActiveRitualId] = useState<string>("vishesh-havan");
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const handleSelectRitual = (ritualId: string) => {
    setActiveRitualId(ritualId);
    setActiveStepIdx(0);
  };

  return (
    <section
      id="havan-puja"
      aria-labelledby="havan-puja-heading"
      className="w-full below-fold-section"
    >
      {/* Part 1: Deep Maroon Spread (What is Havan, Why Perform & Solutions Intro) */}
      <HavanIntroPart data={data} />

      {/* Part 2: Unified Parchment Showcase with All 12 Poster Rituals, Process, Price & Duration */}
      <HavanTypesStage
        data={data}
        activeRitualId={activeRitualId}
        activeStepIdx={activeStepIdx}
        onSelectRitual={handleSelectRitual}
        onSelectStep={setActiveStepIdx}
      />
    </section>
  );
}
