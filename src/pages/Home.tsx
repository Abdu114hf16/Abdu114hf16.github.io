import { ExternalLink, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '../components/BrandIcons';
import ToolStrip from '../components/ToolStrip';
import { CREDENTIALS_PREVIEW, CV_SUMMARY, EDUCATION, PAGES, SITE } from '../data/site';
import { useSeo } from '../hooks/useSeo';
import s from './Home.module.css';

export default function Home() {
  useSeo(PAGES.home.title, PAGES.home.description);

  return (
    <main id="main" tabIndex={-1} className={`wrap ${s.home}`}>
      <section className={s.introduction} aria-labelledby="name">
        <img
          className={s.portrait}
          src="/img/portrait.webp"
          alt="Abdullah Alshammari"
          width="480"
          height="720"
          fetchPriority="high"
        />
        <div className={s.identity}>
          <h1 id="name">{SITE.name}</h1>
          <p className={s.role}>
            {SITE.disciplines.split(' · ').map((discipline, index) => (
              <span key={discipline} className={s.discipline}>
                {index > 0 ? <span className={s.separator} aria-hidden="true">·</span> : null}
                {discipline}
              </span>
            ))}
          </p>
          <p className={s.location}><MapPin size={14} aria-hidden="true" /> {SITE.location}</p>
        </div>
        <div className={s.education}>
          <p>{EDUCATION.degree}</p>
          <p className={s.school}>{EDUCATION.school}</p>
          <p className={s.honors}>{EDUCATION.honors} <span>·</span> GPA {EDUCATION.gpa}</p>
        </div>
        <div className={s.actions}>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className={s.whatsapp} aria-label={`Start a WhatsApp conversation: ${SITE.phone}`}>
            <WhatsappIcon size={18} aria-hidden /> {SITE.phone}
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className={s.social} aria-label="LinkedIn">
            <LinkedinIcon size={17} aria-hidden /> <span>LinkedIn</span>
          </a>
          <a href={SITE.github} target="_blank" rel="noopener noreferrer" className={s.social} aria-label="GitHub">
            <GithubIcon size={17} aria-hidden /> <span>GitHub</span>
          </a>
          <a href={`mailto:${SITE.email}`} className={s.social} aria-label={`Email ${SITE.name}`}>
            <Mail size={18} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className={s.section} aria-labelledby="about-title">
        <h2 id="about-title">About</h2>
        <p className={s.summary}>{CV_SUMMARY}</p>
        <ToolStrip />
      </section>

      <section className={s.section} aria-labelledby="certificates-title">
        <div className={s.sectionHeading}>
          <h2 id="certificates-title">Certificates</h2>
          <Link to="/cv#credentials">View all</Link>
        </div>
        <ul className={s.certificates}>
          {CREDENTIALS_PREVIEW.map((certificate) => {
            const content = (
              <>
                <div className={s.certificateBody}>
                  <h3>{certificate.title}</h3>
                  <p>{certificate.org}{certificate.earned ? ` · ${certificate.earned}` : ''}</p>
                </div>
                {certificate.href ? <ExternalLink size={16} aria-hidden="true" /> : null}
              </>
            );

            return (
              <li key={certificate.title}>
                {certificate.href ? (
                  <a className={s.certificate} href={certificate.href} target="_blank" rel="noopener noreferrer">
                    {content}
                  </a>
                ) : <div className={s.certificate}>{content}</div>}
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
