import { Link } from 'react-router';
import CaseStudy, {
  CompareTable,
  Finding,
  Limits,
  Note,
  Question,
  Section,
  Steps,
  Summary,
  TechStack,
} from './CaseStudy';
import s from './PsDiscSentiment.module.css';

/** PlayStation shape marks: part of the project's own brand, kept scoped. */
function Marks({ size }: { size?: 'sm' }) {
  return (
    <span className={size === 'sm' ? `${s.marks} ${s.marksSm}` : s.marks} aria-hidden="true">
      <span className={s.mT}>&#9651;</span>
      <span className={s.mC}>&#9711;</span>
      <span className={s.mX}>&#10005;</span>
      <span className={s.mS}>&#9723;</span>
    </span>
  );
}

const DASH_ROUTE = '/projects/playstation-disc-sentiment/dashboard';

export default function PsDiscSentiment() {
  return (
    <CaseStudy
      slug="playstation-disc-sentiment"
      headline="How Negative Was the Reaction, Exactly?"
      hero={{ src: '/img/hero-ps.webp', alt: 'PlayStation end of discs sentiment analysis', w: 720, h: 240 }}
    >
      <Section title="Executive summary">
        <Summary
          problem="A product announcement provoked an obvious backlash, and every account of it was an anecdote. Nobody had a number."
          approach="Collected public reactions from the days after the announcement, de-duplicated them to one row per post, and scored every one with multilingual transformer-based sentiment classification so non-English reactions counted equally."
          result="56,677 unique reactions scored: 63% negative, 27% neutral, 10% positive, with an average sentiment of -0.44 on a scale from -1 to +1."
          limitation="This is a sample of one platform's public replies in one short window. It measures the loud part of a conversation, not PlayStation's customers."
        />
      </Section>

      <Section title="Business question">
        <Question>
          The mood clearly leans negative, but exactly how negative, and how does it compare against the positive
          and neutral voices?
        </Question>
        <p>
          On 1 July 2026 PlayStation announced that new games would stop shipping on physical discs from January
          2028. The post passed a million views within days. For a community that has bought boxed games for
          nearly thirty years the reaction was never going to be quiet, but "the reaction was bad" is not a
          finding. The question is how bad, relative to what.
        </p>
        <img
          className={s.introShot}
          src="/img/ps-tweet.webp"
          alt="The PlayStation announcement post, showing over one million views"
          width="840"
          height="621"
          loading="lazy"
          decoding="async"
        />
      </Section>

      <Section title="Data and quality">
        <p>
          Reactions were collected from X in the first days after the announcement, covering direct replies,
          quote posts and wider mentions, along with their engagement figures. The raw pull is noisy, so each
          reaction was de-duplicated by post id, empty and deleted bodies were dropped, and what remained was one
          clean row per post carrying its text, language, timestamp and engagement. That left 56,677 unique
          reactions.
        </p>
        <p>
          Roughly a fifth of them are not in English. That single fact decided the method: an English-only
          classifier would have silently dropped or mis-scored a fifth of the conversation, and the resulting
          percentage would have looked just as precise.
        </p>
      </Section>

      <Section title="Approach">
        <Steps
          items={[
            'Collected public replies, quote posts and mentions from the days following the announcement.',
            'De-duplicated by post id and removed empty or deleted bodies.',
            'Scored every reaction with multilingual transformer-based sentiment classification, tuned for short social text.',
            'Derived a label, a signed score from -1 to +1 and per-class probabilities for each reaction.',
            'Added language and day fields so the result could be sliced by both.',
            'Built an interactive dashboard so the distribution can be filtered rather than only quoted.',
          ]}
        />
      </Section>

      <Section title="Results">
        <CompareTable
          caption="Sentiment across 56,677 scored reactions"
          head={['Sentiment', 'Share of reactions']}
          rows={[
            ['Negative', '63%'],
            ['Neutral', '27%'],
            ['Positive', '10%'],
          ]}
          highlight={0}
        />
        <p>
          The mean signed sentiment is <strong>-0.44</strong> on a scale from -1 to +1. Negative reactions
          outnumber positive ones by more than six to one. The most-liked reaction in the sample, at around 22,000
          likes, called the change "the final nail in the coffin of the company I once loved", which is a fair
          summary of where the distribution sits.
        </p>
        <Note>
          These percentages describe the reactions that were collected. They are not an estimate of what
          PlayStation owners think, and the section below explains why the difference matters.
        </Note>
      </Section>

      <h2 className={s.tryit}>
        Try It Yourself <Marks size="sm" />
      </h2>

      <div className={s.cta}>
        <div className={s.ctaInfo}>
          <Marks />
          <div>
            <p className={s.ctaTitle}>Interactive Sentiment Dashboard</p>
            <div className={s.mini} role="img" aria-label="63 percent negative, 27 percent neutral, 10 percent positive">
              <span className={s.miniNeg} style={{ width: '63%' }} />
              <span className={s.miniNeu} style={{ width: '27%' }} />
              <span className={s.miniPos} style={{ width: '10%' }} />
            </div>
            <p className={s.miniLbl}>
              63% negative · 27% neutral · 10% positive&nbsp; | &nbsp;56,677 reactions, clickable filters,
              PlayStation Remote
            </p>
          </div>
        </div>
        <Link className={s.launch} to={DASH_ROUTE} target="_blank" rel="noopener">
          Full View
        </Link>
      </div>

      <Section title="Findings">
        <Finding
          n={1}
          observed="63% of scored reactions are negative against 10% positive, with a mean sentiment of -0.44."
          meaning="The reaction is not merely mixed-leaning-negative. It is lopsided, and the size of the gap is the part that anecdotes could not have established."
        />
        <Finding
          n={2}
          observed="Around one reaction in five is not in English."
          meaning="Language coverage was a methodological requirement, not a nice extra. An English-only pipeline would have produced a confident number from four fifths of the data."
        />
        <Finding
          n={3}
          observed="The reaction volume is concentrated in the first days after the post."
          meaning="This captures the immediate response. Sentiment measured weeks later, after the initial wave, would be a different measurement and should not be compared to it directly."
        />
      </Section>

      <Section title="What this does not measure">
        <p>
          56,677 reactions is a large sample of a conversation and not a sample of a customer base. People who
          reply to a corporate announcement are self-selected: they are the ones with something to say, and
          strong feelings travel further than mild ones. A survey of PlayStation owners would be a different
          instrument measuring a different population, and it would be entitled to a different answer.
        </p>
      </Section>

      <Limits
        items={[
          'Platform selection bias. This is one platform in one language mix, and its user base is not the gaming public.',
          'Self-selection. Replying to an announcement is a choice, and the people who make it are not a random sample of anyone.',
          'Automated and duplicate accounts are not fully separable from real ones. De-duplication removed repeated posts, not coordinated ones.',
          'Sarcasm and irony are systematically hard for sentiment models, and a backlash conversation is unusually full of both. Expect some genuinely negative posts scored neutral.',
          'Language coverage is broad but not uniform. Model accuracy varies by language, so per-language shares are less reliable than the overall figure.',
          'A single short collection window. This is the immediate reaction, not a trend.',
        ]}
      />

      <Section title="Tech stack">
        <TechStack
          items={[
            'Python',
            'pandas',
            'Hugging Face Transformers',
            'CardiffNLP XLM-RoBERTa',
            'TwitterAPI.io',
            'Power BI',
          ]}
        />
      </Section>

      <Section title="Takeaway">
        <p>
          The pipeline was the smaller half of this project. The larger half was the dashboard, because a
          percentage in a paragraph is something a reader has to take on trust, while a filterable distribution
          is something they can interrogate. Pairing the two is what turned a CSV into a result someone would
          actually explore.
        </p>
        <div className={s.resCard}>
          <p>Explore the interactive dashboard:</p>
          <Link className={s.launch} to={DASH_ROUTE} target="_blank" rel="noopener">
            Open the Interactive Dashboard
          </Link>
        </div>
      </Section>
    </CaseStudy>
  );
}
