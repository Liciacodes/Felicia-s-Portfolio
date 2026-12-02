import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import {
  ArrowSquareOut,
  ArrowsClockwise,
  ArrowUpRight,
} from "phosphor-react";
import { featuredProject, moreProjects, projects } from "../data";
import SectionTitle from "./SectionTitle";
import TechPill from "./TechPill";

// Projects with a case study show only their opening sentence as a teaser.
const firstSentence = (text) => {
  const end = text.indexOf(". ");
  return end === -1 ? text : text.slice(0, end + 1);
};

// Text between backticks in a lesson is code, shown in the mono font.
const withCode = (text) =>
  text.split("`").map((part, index) =>
    index % 2 === 1 ? (
      <code key={index} className="font-mono text-[0.9em] font-medium">
        {part}
      </code>
    ) : (
      part
    )
  );

// Media is cropped from the top unless the project asks for a centred crop
// with `media.position: "center"`.
const mediaClass = (media) =>
  `w-full h-full object-cover ${
    media.position === "center" ? "object-center" : "object-top"
  }`;

function ProjectVideo({ project }) {
  const videoRef = useRef(null);
  const inView = useInView(videoRef, { amount: 0.3 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return;
    if (inView) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [inView, reduceMotion]);

  return (
    <video
      ref={videoRef}
      src={project.media.src}
      poster={project.media.poster}
      aria-label={`${project.title} demo`}
      className={mediaClass(project.media)}
      preload="none"
      controls={reduceMotion}
      loop
      muted
      playsInline
    />
  );
}

// Stands in for the picture when a project has none, or its picture won't
// load: the project's name on the plain block.
function MediaFallback({ title }) {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center w-full h-full p-6 text-center"
    >
      <span className="text-[22px] md:text-[28px] font-bold text-sandDark leading-tight tracking-[-0.02em] line-clamp-3 [overflow-wrap:anywhere]">
        {title}
      </span>
    </div>
  );
}

function ProjectMedia({ project }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!project.media || imageFailed) {
    return <MediaFallback title={project.title} />;
  }

  return project.media.type === "video" ? (
    <ProjectVideo project={project} />
  ) : (
    <img
      src={project.media.src}
      alt={`${project.title} preview`}
      className={mediaClass(project.media)}
      loading="lazy"
      onError={() => setImageFailed(true)}
    />
  );
}

// A card flips only when its project has a lesson to show on the back.
// A featured card spans the full width; on large screens its media sits on
// the left and its text on the right. On smaller screens it stacks like the
// others.
function ProjectCard({ project, featured = false }) {
  const [flipped, setFlipped] = useState(false);
  const flipButton = useRef(null);
  const flipBackButton = useRef(null);
  const hasFlipped = useRef(false);
  const canFlip = Boolean(project.lesson);
  const hasCaseStudyLink = Boolean(project.caseStudyUrl);

  // After a flip, keyboard focus follows to the side that is now showing.
  useEffect(() => {
    if (!hasFlipped.current) return;
    const button = flipped ? flipBackButton.current : flipButton.current;
    button?.focus({ preventScroll: true });
  }, [flipped]);

  const flip = () => {
    hasFlipped.current = true;
    setFlipped((current) => !current);
  };

  // The side facing away can't be clicked, tabbed to or read out.
  const hidden = (isHidden) =>
    canFlip && isHidden ? { inert: "", "aria-hidden": true } : {};

  return (
    <article className="flip">
      <div className={`flip-inner ${flipped ? "is-flipped" : ""}`}>
        <div
          className={`flip-face flip-front flex flex-col rounded-2xl bg-white border border-ink/10 shadow-soft overflow-hidden ${
            featured ? "lg:flex-row" : ""
          }`}
          {...hidden(flipped)}
        >
          <div
            className={`aspect-[16/10] bg-sand/15 border-b border-ink/10 overflow-hidden ${
              featured
                ? "lg:relative lg:w-1/2 lg:shrink-0 lg:aspect-auto lg:min-h-[375px] lg:border-b-0 lg:border-r"
                : ""
            }`}
          >
            {/* On large screens the text sets the featured card's height and
                the media fills it, so a tall video can't stretch the card.
                The 375px minimum keeps the box no wider than 16:10 (it is at
                most 600px wide), so a 16:10 video is never cropped top or
                bottom. */}
            {featured ? (
              <div className="w-full h-full lg:absolute lg:inset-0">
                <ProjectMedia project={project} />
              </div>
            ) : (
              <ProjectMedia project={project} />
            )}
          </div>

          <div className="flex flex-col flex-grow p-5 md:p-7">
            <h3 className="text-[26px] md:text-[30px] font-bold text-ink leading-tight tracking-[-0.02em] [overflow-wrap:anywhere]">
              {project.title}
            </h3>

            {/* A guard against a runaway description stretching the card and
                its neighbour. The limits sit above what the current
                descriptions need, so none of them is cut. */}
            <p className="text-ink text-[16px] md:text-[17px] leading-relaxed mt-2 line-clamp-[12] sm:line-clamp-[8]">
              {hasCaseStudyLink
                ? firstSentence(project.description)
                : project.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-4">
              {project.technologies.map((tech) => (
                <TechPill key={tech}>{tech}</TechPill>
              ))}
            </div>

            {hasCaseStudyLink && (
              <a
                href={project.caseStudyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-accentText text-[15px] font-medium mt-2 self-start underline-offset-4 hover:underline"
              >
                Read full case study
                <ArrowSquareOut size={16} weight="bold" />
              </a>
            )}

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-auto pt-5">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group press-colors inline-flex items-center gap-2 min-h-[44px] rounded-xl bg-ink hover:bg-[#613309] text-white px-4 text-[15px] font-medium"
              >
                View live
                <ArrowUpRight
                  size={16}
                  weight="bold"
                  className="text-accent transition-transform duration-200 ease-signature group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] text-ink text-[15px] font-medium underline-offset-4 hover:underline"
                >
                  View on GitHub
                </a>
              )}

              {canFlip && (
                <button
                  ref={flipButton}
                  type="button"
                  onClick={flip}
                  aria-label={`Flip the ${project.title} card to see what it taught me`}
                  className="press ml-auto inline-flex items-center gap-2 min-h-[44px] rounded-full bg-accent text-ink px-4 text-[15px] font-semibold"
                >
                  Flip
                  <ArrowsClockwise size={16} weight="bold" />
                </button>
              )}
            </div>
          </div>
        </div>

        {canFlip && (
          <div
            className="flip-face flip-back flex flex-col rounded-2xl bg-ink text-white shadow-soft p-7 md:p-10"
            {...hidden(!flipped)}
          >
            <p className="font-mono text-[13px] md:text-[14px] text-sand">
              {project.title}
            </p>
            <p className="text-[18px] md:text-[20px] font-medium text-white/70 mt-8 md:mt-14">
              What it taught me
            </p>
            <p className="max-w-3xl text-[26px] md:text-[34px] font-semibold leading-[1.2] tracking-[-0.02em] mt-3 mb-8">
              {withCode(project.lesson)}
            </p>
            <button
              ref={flipBackButton}
              type="button"
              onClick={flip}
              className="press mt-auto self-start inline-flex items-center gap-2 min-h-[44px] rounded-full border border-white/70 px-4 text-[15px] font-semibold"
            >
              Flip back
              <ArrowsClockwise size={16} weight="bold" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

// Smaller projects: a name, one sentence and the links. No media, no flip.
function MoreProjects() {
  if (moreProjects.length === 0) return null;

  return (
    <div className="mt-14 md:mt-20">
      <h3 className="text-[26px] md:text-[30px] font-bold text-ink leading-tight tracking-[-0.02em]">
        More projects
      </h3>

      <ul className="mt-4 md:mt-6 border-b border-ink/10">
        {moreProjects.map((project) => (
          <li
            key={project.title}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-x-8 gap-y-2 py-5 border-t border-ink/10"
          >
            <div className="min-w-0">
              <h4 className="text-[20px] md:text-[22px] font-bold text-ink leading-tight tracking-[-0.01em] [overflow-wrap:anywhere]">
                {project.title}
              </h4>
              <p className="text-ink text-[16px] md:text-[17px] leading-relaxed mt-1">
                {firstSentence(project.description)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 shrink-0">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 min-h-[44px] text-ink text-[15px] font-medium underline-offset-4 hover:underline"
                >
                  View live
                  <span className="sr-only"> {project.title}</span>
                  <ArrowUpRight
                    size={16}
                    weight="bold"
                    className="text-accentText transition-transform duration-200 ease-signature group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              )}

              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] text-ink text-[15px] font-medium underline-offset-4 hover:underline"
                >
                  View on GitHub
                  <span className="sr-only"> {project.title}</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Projects() {
  // The heading counts the featured card and the grid, not the short list.
  const projectCount = projects.length + (featuredProject ? 1 : 0);

  // With nothing to show, a heading over an empty space would look broken.
  if (projectCount === 0 && moreProjects.length === 0) return null;

  return (
    <section
      id="projects"
      className="w-full px-4 sm:px-6 lg:px-10 mt-20 md:mt-[148px] scroll-mt-24"
    >
      <div className="w-full max-w-[1200px] mx-auto">
        <SectionTitle title={"Projects "} projectNumber={projectCount} />

        {featuredProject && (
          <div className="mb-6 md:mb-8">
            <ProjectCard project={featuredProject} featured />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <MoreProjects />
      </div>
    </section>
  );
}

export default Projects;
