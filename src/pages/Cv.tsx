import { Award, ExternalLink, Printer } from 'lucide-react';
import Panel from '../components/Panel';
import Reveal from '../components/Reveal';
import { useSeo } from '../hooks/useSeo';
import { CREDENTIALS, EDUCATION, EXPERIENCE, LANGUAGES, PAGES, PROFILE, SITE, SKILLS } from '../data/site';
import s from './Cv.module.css';

const SPEC: Array<{ term: string; value: string }> = [
  { term: 'Target paths', value: SITE.disciplines },
  { term: 'Level', value: 'Graduate and entry-level' },
  { term: 'Location', value: `${SITE.location} · Open to relevant opportunities` },
];

export default function Cv() {
  useSeo(PAGES.cv.title, PAGES.cv.description);

  return (
    <main id="main" tabIndex={-1} className="wrap">
      <section className={s.head}>
        <p className="eyebrow">
          profile card <b>·</b> abdullah alshammari
        </p>
        <h1>CV</h1>
        <p className={s.lede}>
          {SITE.name}, {SITE.location}
        </p>
        {/* The model-card framing stays, but the labels say what they mean.
            "Intended use" and "deployment" are a joke a recruiter has to
            decode before they can read the line. */}
        <dl className={s.spec}>
          {SPEC.map((row) => (
            <div key={row.term}>
              <dt>{row.term}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
        {/* No PDF download. The old file no longer matches this page, and a
            stale resume in a recruiter's inbox outlives any correction here.
            Printing this page produces a current one; the print stylesheet in
            base.css is what makes that a real answer rather than a fallback. */}
        <p className={s.actions}>
          <button type="button" className={s.print} onClick={() => window.print()}>
            <Printer size={16} aria-hidden="true" /> Print or save as PDF
          </button>
          <span className={s.pdfNote}>
            The downloadable PDF is being rebuilt to match this page. Until it is, this page is the current
            version.
          </span>
        </p>
        <blockquote className={s.quote}>
          "The future of Saudi Arabia is not dependent on oil but on the minds of our people and their ability to
          unleash their potential."
          <footer>Prince Mohammed bin Salman</footer>
        </blockquote>
      </section>

      <Reveal>
        <Panel eyebrow="profile" title="Summary">
          <div className={s.prose}>
            {PROFILE.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>
        </Panel>
      </Reveal>

      <Reveal>
        <Panel id="experience" eyebrow="experience" title={EXPERIENCE.role}>
          <p className={s.org}>
            {EXPERIENCE.org} <b>·</b> {EXPERIENCE.place} <b>·</b> {EXPERIENCE.period}
          </p>
          <ul className={s.bullets}>
            {EXPERIENCE.bullets.map((b) => (
              <li key={b.slice(0, 24)}>{b}</li>
            ))}
          </ul>
        </Panel>
      </Reveal>

      <Reveal>
        <Panel id="education" eyebrow="education" title="Education">
          <div className={s.edu}>
            <div>
              <p className={s.eduName}>{EDUCATION.degree}</p>
              <p className={s.eduLine}>
                {EDUCATION.school} <b>·</b> {EDUCATION.place}
              </p>
              <p className={s.eduLine}>
                Awarded {EDUCATION.awarded} <b>·</b> {EDUCATION.honors}
              </p>
            </div>
            <div className={s.gpa}>
              <span className={s.gpaValue}>{EDUCATION.gpaValue}</span>
              <span className={s.gpaCap}>GPA / {EDUCATION.gpaMax.toFixed(1)}</span>
            </div>
          </div>
        </Panel>
      </Reveal>

      <Reveal>
        <Panel eyebrow="capabilities" title="Skills">
          <dl className={s.skills}>
            {SKILLS.map((g) => (
              <div key={g.group} className={s.skillRow}>
                <dt>{g.group}</dt>
                <dd>{g.items}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </Reveal>

      <Reveal>
        <Panel id="credentials" eyebrow="validation" title="Certifications & Professional Development">
          <ul className={s.certs}>
            {CREDENTIALS.map((c) => {
              const body = (
                <>
                  <Award size={18} className={s.certIcon} aria-hidden="true" />
                  <span className={s.certBody}>
                    <span className={s.certTitle}>{c.title}</span>
                    <span className={s.certOrg}>{c.org}</span>
                  </span>
                  {/* The icon is the promise of a working credential page, so
                      it only appears where a URL has actually been checked. */}
                  {c.href && <ExternalLink size={15} className={s.certExt} aria-hidden="true" />}
                </>
              );
              return (
                <li key={c.title}>
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className={s.cert}>
                      {body}
                    </a>
                  ) : (
                    <div className={s.cert}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Panel>
      </Reveal>

      <Reveal>
        <Panel eyebrow="locale" title="Languages">
          <table className={s.langs}>
            <thead>
              <tr>
                <th>Language</th>
                <th>Proficiency</th>
              </tr>
            </thead>
            <tbody>
              {LANGUAGES.map((l) => (
                <tr key={l.language}>
                  <td>{l.language}</td>
                  <td>{l.level}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </Reveal>
    </main>
  );
}
