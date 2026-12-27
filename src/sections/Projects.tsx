import { getGitHubProjects } from "@/lib/github";
import { SectionWrapper } from "@/components/effects/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { skills } from "@/data/site";

/**
 * A deliberately curated subset, not "every repo with the portfolio topic" —
 * the strongest, most visually substantiated work rather than an exhaustive
 * list. Order is editorial (lead with the most rigorous/published piece),
 * not alphabetical or fetch order. Every entry here has a real result image.
 */
const FEATURED_IDS = [
  "retractionbench",
  "arsenic-adaptive-testing",
  "Med_AI-bias-audit",
  "pediatric-appendicitis-multimodal-ai",
  "GeneCpGFinder",
  "OpenClock",
  "Deconvolution-review",
  "nematic-orientation-histopathology",
  "topognn-tnbc-recurrence",
  "brca-singlecell-pam50",
];

export async function Projects() {
  const projects = await getGitHubProjects();
  const byId = new Map(projects.map((p) => [p.id, p]));
  const featured = FEATURED_IDS.map((id) => byId.get(id)).filter((p) => p != null);

  return (
    <SectionWrapper id="projects" className="overflow-visible">
      <div className="cinema-container-full">
        <SectionHeading
          index="02"
          label="Projects"
          title="Selected research projects"
          emphasis="projects"
          description="LLM evaluation, medical imaging, genomics, and spatial biology, each with its code on GitHub. Null and negative results are reported as they came out."
        />
      </div>

      <ProjectsSection projects={featured} />

      {/* The methods and tools behind these projects, grouped as in the CV */}
      <div className="cinema-container-full mt-20">
        <p className="section-label">Methods &amp; tools</p>
        <dl className="mt-6 border-t border-black/10">
          {skills.map((s) => (
            <div key={s.group} className="grid grid-cols-1 gap-1.5 border-b border-black/10 py-4 md:grid-cols-12 md:gap-8">
              <dt className="font-display text-[20px] font-bold leading-snug tracking-tight text-cinema-text md:col-span-3 md:text-[21px]">
                {s.group}
              </dt>
              <dd className="text-[18.5px] leading-snug text-cinema-muted md:col-span-9">{s.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </SectionWrapper>
  );
}
