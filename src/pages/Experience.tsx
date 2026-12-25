import { MapPin } from 'lucide-react';
import { EXPERIENCE, PAGES } from '../data/site';
import { useSeo } from '../hooks/useSeo';
import s from './Experience.module.css';

export default function Experience() {
  useSeo(PAGES.experience.title, PAGES.experience.description);

  return (
    <main id="main" tabIndex={-1} className={`wrap ${s.page}`}>
      <h1>Experience</h1>
      <article className={s.position}>
        <header className={s.company}>
          <div className={s.companyMark} aria-hidden="true">OBS</div>
          <div>
            <h2>{EXPERIENCE.org}</h2>
            <p><MapPin size={14} aria-hidden="true" />{EXPERIENCE.place}</p>
          </div>
        </header>

        <div className={s.role}>
          <h3>{EXPERIENCE.role}</h3>
          <p>{EXPERIENCE.period}</p>
        </div>

        <div className={s.tasks}>
          {EXPERIENCE.tasks.map((task) => (
            <section key={task.title}>
              <h4>{task.title}</h4>
              <ul>{task.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
            </section>
          ))}
        </div>

      </article>
    </main>
  );
}
