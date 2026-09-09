import { Mail } from 'lucide-react';
import { Link } from 'react-router';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import PipelineHero from '../components/PipelineHero';
import KpiTile from '../components/KpiTile';
import Panel from '../components/Panel';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import { useSeo } from '../hooks/useSeo';
import { ABOUT, CREDENTIALS_PREVIEW, EXPERIENCE, PAGES, PRACTICE, SITE } from '../data/site';
import { homeFeatured } from '../data/projects';
import s from './Home.module.css';

const DISCIPLINES = ['Data Science', 'Business Intelligence', 'Data Engineering', 'AI'];

export default function Home() {
  useSeo(PAGES.home.title, PAGES.home.description);

  return (
    <main id="main" tabIndex={-1} className="wrap">
      <section className={s.hero}>
        {/* Three cells, not two: on a phone the portrait sits beside the name
            instead of above it, so the page still leads with who this is. */}
        <div className={s.heroGrid}>
          <p className={`eyebrow ${s.heroEyebrow}`}>
            portfolio <b>·</b> data &amp; ai <b>·</b> riyadh
          </p>
          <div className={s.identity}>
            <h1 className={s.name}>{SITE.name}</h1>
            {/* One static line. Each discipline is its own span so a narrow
                screen breaks at a separator rather than inside a name. */}
            <p className={s.subtitle}>
              {DISCIPLINES.map((d, i) => (
                <span key={d} className={s.discipline}>
                  {i > 0 && <b aria-hidden="true">·</b>}
                  {d}
                </span>
              ))}
            </p>
          </div>
          <div className={s.portraitFrame}>
            <img
              src="/img/portrait.webp"
              alt="Professional portrait of Abdullah Alshammari"
              width="480"
              height="720"
              fetchPriority="high"
            />
          </div>
          <div className={s.rest}>
            <p className={s.pitch}>
              I build decision-ready data solutions, from reliable data foundations and analytical models to
              dashboards and applied AI.
            </p>
            <p className={s.meta}>
              Computer Science Graduate <b>·</b> King Saud University <b>·</b> <b>First-Class Honors</b>{' '}
              <b>·</b> Riyadh, Saudi Arabia <b>·</b> Open to graduate and entry-level opportunities
            </p>
            <div className={s.ctas}>
              <Link to="/#selected-work" className={s.btn}>
                Explore Selected Work
              </Link>
              <Link to="/cv" className={`${s.btn} ${s.btnGhost}`}>
                View CV
              </Link>
              <a
                href={SITE.github}
                className={`${s.btn} ${s.btnGhost}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon size={16} aria-hidden /> GitHub
              </a>
            </div>
            {/* No phone number. It belongs in an application, not in public
                HTML that scrapers read. */}
            <ul className={s.contact}>
              <li>
                <a href={`mailto:${SITE.email}`}>
                  <Mail size={16} aria-hidden="true" /> {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                  <LinkedinIcon size={16} aria-hidden /> LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className={s.pipeline}>
          <PipelineHero />
        </div>
      </section>

      <Reveal>
        <div className={s.kpis}>
          <KpiTile
            label="GPA · KSU"
            to={4.87}
            decimals={2}
            caption="of 5.00 · First-Class Honors"
            ring={4.87 / 5}
            href="/cv#education"
          />
          <KpiTile
            label="Financing scenarios"
            to={12}
            caption="Liquidity and break-even analysis"
            href="/projects/real-estate-liquidity-scenario-analysis"
          />
          <KpiTile
            label="Best holdout R²"
            to={0.91}
            decimals={2}
            caption="Medical-cost prediction"
            ring={0.91}
            href="/projects/medical-cost-prediction"
          />
          <KpiTile
            label="Documents indexed"
            to={209527}
            caption="Boolean retrieval in &lt;100 &#181;s"
            href="/projects/boolean-search-engine"
          />
        </div>
      </Reveal>

      <Reveal>
        <Panel id="selected-work" eyebrow="selected evidence" title="Work Across the Data Lifecycle">
          <p className={s.sectionLede}>
            Selected projects demonstrating how I prepare and structure data, build analytical and
            machine-learning solutions, and communicate findings for practical decisions.
          </p>
          <div className={s.work}>
            {homeFeatured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <p className={s.more}>
            <Link to="/projects">See all case studies</Link>
          </p>
        </Panel>
      </Reveal>

      <Reveal>
        <Panel id="experience" eyebrow="professional experience" title={EXPERIENCE.role}>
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
        <Panel eyebrow="profile" title="About Me">
          <div className={s.prose}>
            {ABOUT.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>
        </Panel>
      </Reveal>

      <Reveal>
        <Panel eyebrow="capability map" title="Areas of Practice">
          <ul className={s.practice}>
            {PRACTICE.map((a) => (
              <li key={a.title} className={s.area} data-tone={a.tone}>
                <span className={s.areaDot} aria-hidden="true" />
                <h3 className={s.areaTitle}>{a.title}</h3>
                <p className={s.areaBody}>{a.body}</p>
              </li>
            ))}
          </ul>
        </Panel>
      </Reveal>

      <Reveal>
        <Panel eyebrow="validation" title="Credentials">
          <ul className={s.creds}>
            {CREDENTIALS_PREVIEW.map((c) => (
              <li key={c.title}>
                <span className={s.credTitle}>{c.title}</span>
                <span className={s.credOrg}>{c.org}</span>
              </li>
            ))}
          </ul>
          <p className={s.more}>
            <Link to="/cv#credentials">View all credentials</Link>
          </p>
        </Panel>
      </Reveal>

      <Reveal>
        <Panel eyebrow="next step" title="Open to Graduate and Entry-Level Roles">
          <p className={s.sectionLede}>
            If your team works on data foundations, analytics, machine learning, or applied AI, I would be glad
            to hear about it.
          </p>
          <div className={s.ctas}>
            <Link to="/contact" className={s.btn}>
              Get in touch
            </Link>
            <Link to="/cv" className={`${s.btn} ${s.btnGhost}`}>
              View CV
            </Link>
          </div>
        </Panel>
      </Reveal>
    </main>
  );
}
