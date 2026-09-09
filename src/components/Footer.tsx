import { Mail } from 'lucide-react';
import { Link } from 'react-router';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { SITE } from '../data/site';
import s from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={`wrap ${s.row}`}>
        <div>
          <p className={s.credit}>
            {SITE.name} <b>·</b> {SITE.role} <b>·</b> {SITE.location}
          </p>
          <p className={s.copy}>&copy; {new Date().getFullYear()} {SITE.name}. Designed and built by hand.</p>
        </div>
        <nav className={s.links} aria-label="Elsewhere">
          <a href={SITE.github} target="_blank" rel="noopener noreferrer">
            <GithubIcon size={15} aria-hidden /> GitHub
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedinIcon size={15} aria-hidden /> LinkedIn
          </a>
          <a href={`mailto:${SITE.email}`}>
            <Mail size={15} aria-hidden="true" /> Email
          </a>
          <Link to="/cv">CV</Link>
        </nav>
      </div>
    </footer>
  );
}
