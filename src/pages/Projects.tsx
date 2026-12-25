import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { published } from '../data/projects';
import { PAGES } from '../data/site';
import { useSeo } from '../hooks/useSeo';
import s from './Projects.module.css';

const orderedProjects = published.toSorted((a, b) => {
  const engineeringFirst = Number(b.domains.includes('data-engineering')) - Number(a.domains.includes('data-engineering'));
  return engineeringFirst || (a.featuredRank ?? Infinity) - (b.featuredRank ?? Infinity);
});

export default function Projects() {
  useSeo(PAGES.projects.title, PAGES.projects.description);

  return (
    <main id="main" tabIndex={-1} className={`wrap ${s.page}`}>
      <h1>Projects</h1>
      <ol className={s.list} aria-label="Project list">
        {orderedProjects.map((project) => (
          <li key={project.slug}>
            <Link className={s.project} to={`/projects/${project.slug}`}>
              <div className={s.body}>
                <h2>{project.title}</h2>
                <p>{project.summary}</p>
                <div className={s.metadata}>
                  {project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </div>
              <ArrowUpRight className={s.arrow} size={20} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
