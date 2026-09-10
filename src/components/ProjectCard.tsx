import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import ProjectCover from './ProjectCover';
import { ContextChip, DomainBadges } from './ProjectMeta';
import type { Project } from '../data/projects';
import s from './ProjectCard.module.css';

/**
 * The Selected Work card.
 *
 * One link wraps the whole card, and the visible "Read case study" row is
 * inside it rather than being a second link to the same place: two targets
 * with the same destination is one redundant tab stop per card.
 */
export default function ProjectCard({ project: p }: { project: Project }) {
  return (
    <Link className={s.card} to={`/projects/${p.slug}`}>
      {/* The cover carries this project's verified figures, which appear
          nowhere else on the card, so its accessible name spells them out. */}
      <ProjectCover project={p} />
      <span className={s.meta}>
        <ContextChip context={p.context} />
        <DomainBadges domains={p.domains} />
      </span>
      <h3 className={s.title}>{p.shortTitle ?? p.title}</h3>
      <span className={s.summary}>{p.summary}</span>
      <span className={s.result}>
        <span className={s.resultLabel}>result</span>
        {p.outcome}
      </span>
      <span className={s.cta}>
        Read case study <ArrowRight className={s.arrow} size={16} aria-hidden="true" />
      </span>
    </Link>
  );
}
