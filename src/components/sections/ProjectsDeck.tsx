import Image from "next/image";
import ProjectArt from "@/components/ui/ProjectArt";
import Reveal from "@/components/ui/Reveal";
import Container from "@/components/ui/Container";
import { deckItems } from "@/data/deck";
import type { DeckItem, ProjectStory } from "@/types/portfolio";

function MetricChip({ item }: { item: DeckItem }) {
  if (!item.metric) return null;
  return (
    <span className="inline-flex items-baseline gap-2 rounded-lg border border-accent/30 bg-accent/5 px-3 py-1.5">
      <span className="font-mono text-base font-bold text-accent">
        {item.metric.value}
      </span>
      <span className="text-xs text-muted">{item.metric.label}</span>
    </span>
  );
}

/* Large media for a Work panel: real image if present, else schematic. */
function WorkMedia({ item }: { item: DeckItem }) {
  if (item.image) {
    return (
      <Image
        src={item.image}
        alt={item.imageAlt ?? item.titleKo}
        width={item.imageWidth ?? 1600}
        height={item.imageHeight ?? 1000}
        className="h-auto w-full rounded-2xl border border-border shadow-[0_18px_50px_-20px_rgba(0,0,0,0.75)]"
        sizes="(min-width: 1152px) 1152px, 100vw"
        unoptimized
      />
    );
  }
  return (
    <ProjectArt
      art={item.art}
      className="aspect-[16/9] w-full rounded-2xl border border-border bg-background/60"
    />
  );
}

/* Thumbnail media for a personal-project card. */
function CardMedia({ item }: { item: DeckItem }) {
  if (item.image) {
    return (
      <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-lg border border-border bg-background/60">
        <Image
          src={item.image}
          alt={item.imageAlt ?? item.titleKo}
          fill
          className="object-cover object-top"
          sizes="(min-width: 1024px) 33vw, 100vw"
          unoptimized
        />
      </div>
    );
  }
  return (
    <ProjectArt
      art={item.art}
      className="mb-4 aspect-[16/9] w-full rounded-lg border border-border bg-background/60"
    />
  );
}

function StoryRow({
  step,
  label,
  en,
  children,
}: {
  step: string;
  label: string;
  en: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-3 border-t border-border py-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-accent/70">
          {step} · {en}
        </p>
        <p className="mt-1 text-base font-semibold text-foreground">{label}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function StoryBlock({ story }: { story: ProjectStory }) {
  return (
    <div className="border-b border-border">
      <StoryRow step="01" label="문제 정의" en="Problem">
        <p className="break-keep text-sm leading-relaxed text-muted">
          {story.problem}
        </p>
      </StoryRow>

      <StoryRow step="02" label="해결 과정" en="Approach">
        <ol className="space-y-3">
          {story.process.map((line, i) => (
            <li key={line} className="flex gap-3">
              <span className="mt-0.5 font-mono text-xs text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="break-keep text-sm leading-relaxed text-muted">
                {line}
              </span>
            </li>
          ))}
        </ol>
      </StoryRow>

      <StoryRow step="03" label="성과 및 레슨 런" en="Result · Lesson">
        <ul className="space-y-2">
          {story.results.map((line) => (
            <li key={line} className="flex gap-3">
              <span aria-hidden className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span className="break-keep text-sm font-medium leading-relaxed text-foreground">
                {line}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-5 rounded-lg border border-accent/20 bg-accent/5 px-4 py-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
            Lesson Learned
          </p>
          <p className="mt-1 break-keep text-sm leading-relaxed text-muted">
            {story.lesson}
          </p>
        </div>
      </StoryRow>
    </div>
  );
}

function WorkPanel({ item, index }: { item: DeckItem; index: number }) {
  return (
    <article className="scroll-mt-20 py-14 lg:py-20">
      {/* header (comfortable reading width) */}
      <div className="mx-auto w-full max-w-5xl px-6 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm text-accent/70">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              {item.kicker}
            </span>
          </div>
          <h3 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">
            {item.titleKo}
          </h3>
          {item.titleEn ? (
            <p className="mt-1 font-inter text-sm text-muted">{item.titleEn}</p>
          ) : null}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <MetricChip item={item} />
            <span className="font-mono text-xs text-muted">
              {item.technologies.join(" · ")}
            </span>
          </div>
        </Reveal>
      </div>

      {/* large media (wider, so the diagram/infographic is readable) */}
      <div className="mx-auto mt-8 w-full max-w-6xl px-6 sm:px-8">
        <Reveal delay={0.05}>
          <figure className="sm:px-[2cm]">
            <WorkMedia item={item} />
            <figcaption className="mt-3 text-center font-mono text-xs text-muted">
              {item.oneLiner}
            </figcaption>
          </figure>
        </Reveal>
      </div>

      {/* 문제 정의 → 해결 과정 → 성과 및 레슨 런 */}
      {item.story ? (
        <div className="mx-auto mt-10 w-full max-w-5xl px-6 sm:px-8">
          <Reveal delay={0.1}>
            <StoryBlock story={item.story} />
            {item.note ? (
              <p className="mt-6 text-xs italic text-muted/80">{item.note}</p>
            ) : null}
          </Reveal>
        </div>
      ) : null}
    </article>
  );
}

function ProjectCard({ item }: { item: DeckItem }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-surface/40 p-5">
      <CardMedia item={item} />
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
        {item.kicker}
      </p>
      <h4 className="mt-2 text-lg font-semibold text-foreground">
        {item.titleKo}
      </h4>
      {item.titleEn ? (
        <p className="font-inter text-xs text-muted">{item.titleEn}</p>
      ) : null}
      <p className="mt-2 text-sm leading-relaxed text-muted">{item.oneLiner}</p>

      <div className="mt-auto space-y-3 pt-4">
        {item.metric ? (
          <p className="font-mono text-xs text-accent">
            {item.metric.value}
            <span className="ml-2 text-muted">{item.metric.label}</span>
          </p>
        ) : null}
        <p className="font-mono text-[11px] text-muted">
          {item.technologies.join(" · ")}
        </p>
        {item.link ? (
          <a
            href={item.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-foreground transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {item.link.label} ↗
            <span className="sr-only"> (새 창에서 열림)</span>
          </a>
        ) : null}
        {item.note ? (
          <p className="text-[11px] italic text-muted/70">{item.note}</p>
        ) : null}
      </div>
    </article>
  );
}

function SectionIntro({
  kicker,
  title,
  description,
  className = "",
}: {
  kicker: string;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <Container>
      <Reveal>
        <div className={className}>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {kicker}
          </p>
          <h2 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 max-w-2xl break-keep text-sm text-muted">
            {description}
          </p>
        </div>
      </Reveal>
    </Container>
  );
}

export default function ProjectsDeck() {
  const vehicle = deckItems.filter((i) => i.group === "work");
  const security = deckItems.filter((i) => i.group === "security");
  const cards = deckItems.filter((i) => i.group === "embedded");

  return (
    <section id="projects" aria-label="프로젝트" className="scroll-mt-20 pt-24">
      <SectionIntro
        kicker="03 · Vehicle Control"
        title="Vehicle Control & Verification"
        description="차량 제어 로직과 그 검증을 직접 구현한 개인 프로젝트입니다. 각 프로젝트를 문제 정의 → 해결 과정 → 성과 및 레슨 런 순서로 정리했습니다."
      />
      {vehicle.map((item, i) => (
        <WorkPanel key={item.id} item={item} index={i} />
      ))}

      <SectionIntro
        kicker="03 · Security"
        title="Security"
        description="외부와 연결되고 무선으로 업데이트되는 SDV에서는 제어 SW도 보안을 전제로 합니다. 실무 제품 진단과 버그바운티에서 공격자의 시선으로 코드를 점검한 경험입니다."
        className="mt-8"
      />
      {security.map((item, i) => (
        <WorkPanel key={item.id} item={item} index={vehicle.length + i} />
      ))}

      <Container>
        <Reveal>
          <h2 className="mt-16 text-2xl font-bold text-foreground sm:text-3xl">
            Vehicle · Embedded &amp; Foundation
          </h2>
          <p className="mt-2 max-w-xl break-keep text-sm text-muted">
            센서 모델과, 차량 제어 SW의 기반이 된 C/C++ 제품 개발 경험.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((item) => (
            <Reveal key={item.id}>
              <ProjectCard item={item} />
            </Reveal>
          ))}
        </div>

        <div className="pb-8" />
      </Container>
    </section>
  );
}
