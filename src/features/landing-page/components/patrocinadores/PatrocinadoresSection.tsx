import { SPONSORS } from "../../data/sponsors";
import { SECTION_DISPLAY_TITLE_SWEEP_DELAY_MS } from "../../lib/sectionDisplayTitleTiming";
import { RevealSection } from "../reveal";
import { ScrollAppearText } from "../scroll-effects";
import { SponsorGrid } from "./SponsorGrid";

export const PatrocinadoresSection = (): JSX.Element => {
  return (
    <RevealSection
      id="patrocinadores"
      aria-labelledby="patrocinadores-title"
      surface="flush"
    >
      <div className="text-center">
        <ScrollAppearText id="patrocinadores-title" text="Patrocinadores" />
      </div>

      <SponsorGrid
        revealStartIndex={0}
        baseDelayMs={SECTION_DISPLAY_TITLE_SWEEP_DELAY_MS}
        sponsors={SPONSORS}
      />
    </RevealSection>
  );
};
