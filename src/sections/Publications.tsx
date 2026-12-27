import { Github } from "lucide-react";
import { publications, underReview } from "@/data/publications";
import { SectionWrapper } from "@/components/effects/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PublicationBook } from "@/components/publications/PublicationBook";

export function Publications() {
  return (
    <SectionWrapper id="publications">
      <div className="cinema-container-full">
        <SectionHeading index="01" label="Publications" title="Research contributions" emphasis="contributions" />

        <div className="space-y-20 lg:space-y-28">
          {publications.map((pub, i) => (
            <PublicationBook key={pub.title} pub={pub} index={i} />
          ))}
        </div>

        {/* Submitted work stays apart from the publications above: none of
            it has been accepted yet. */}
        <div className="mt-24 lg:mt-28">
          <p className="section-label">Manuscripts under review</p>
          <p className="mt-3 text-[18.5px] text-cinema-muted">Submitted to journals, not yet accepted.</p>
          <ul className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {underReview.map((m) => (
              <li
                key={m.title}
                className="flex flex-col rounded-[24px] border border-black/10 bg-white/70 p-6 md:p-7"
              >
                <p className="font-mono text-[15.5px] uppercase tracking-[0.06em] text-cinema-blue">{m.status}</p>
                <h3 className="mt-2 font-display text-[22px] font-bold leading-tight tracking-tight text-cinema-text md:text-[24px]">
                  {m.title}
                </h3>
                <p className="mt-3 text-[18.5px] leading-snug text-cinema-soft">{m.authors}</p>
                <p className="mt-1 text-[18.5px] italic leading-snug text-cinema-muted">{m.venue}</p>
                {m.code && (
                  <a
                    href={m.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 self-start pt-5 text-[17.5px] font-semibold text-cinema-text transition-opacity hover:opacity-70"
                  >
                    <Github className="h-4 w-4" /> Code on GitHub
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionWrapper>
  );
}
