import CaseStudy, {
  CompareTable,
  DiagramFigure,
  Finding,
  Limits,
  Note,
  Pending,
  Question,
  Section,
  Steps,
  Summary,
  TechStack,
} from './CaseStudy';
import { Flow } from './Diagrams';

export default function DonorOutreach() {
  return (
    <CaseStudy slug="optimizing-donor-outreach">
      <Section title="Executive summary">
        <Summary
          problem="Writing to every prospective donor costs more than it returns, so an outreach team needs a defensible way to decide who to contact first."
          approach="Profiled the features, transformed the skewed ones, encoded and scaled the rest, benchmarked several classifier families, then tuned the strongest through cross-validated search against a precision-weighted objective."
          result="The tuned boosting model reached 85.68% accuracy and a 0.7223 F0.5 score, up from 84.83% and 0.7029 before tuning."
          limitation="Income above $50,000 is a proxy for capacity, not a record of anyone donating, so the model ranks eligibility rather than willingness."
        />
        <Note>
          Guided project based on Udacity's CharityML exercise; analysis and implementation completed by
          Abdullah Alshammari.
        </Note>
      </Section>

      <Section title="Business question">
        <Question>
          How can an outreach team prioritize a smaller group of likely high-capacity prospects while avoiding
          the cost of sending the same campaign to everyone?
        </Question>
        <p>
          The framing matters more than the model here. A charity is not trying to label people correctly for
          its own sake; it is trying to spend a fixed budget of letters where they have the best chance of
          returning something. That turns a classification exercise into a ranking-and-thresholding one, and it
          decides which error is the expensive one.
        </p>
      </Section>

      <Section title="Data and quality">
        <p>
          The dataset holds roughly 32,000 census records describing age, education, occupation, working hours,
          relationship and capital gains, with income above $50,000 used as the target. That target is the first
          thing worth being honest about: it is a census attribute, not an observed donation. Everything the
          model learns is about who earns above a threshold, and the assumption that this correlates with
          capacity to give is an assumption the project inherits rather than tests.
        </p>
        <p>
          The continuous capital-gain and capital-loss features are heavily skewed, with most records at zero
          and a long tail above it. Left untransformed they dominate any distance or split calculation, so a
          logarithmic transformation was applied before scaling. Categorical fields were one-hot encoded and
          numerical fields scaled to a common range, so no feature carried weight purely because of its units.
        </p>
        <Pending id="do-skew" />
      </Section>

      <Section title="Approach">
        <Steps
          items={[
            'Profiled the numerical and categorical variables, including the share of records above the income threshold.',
            'Applied a logarithmic transformation to the skewed continuous features.',
            'Encoded categorical values and scaled numerical inputs onto a common range.',
            'Split the data into training and test sets before any model saw it.',
            'Compared several classification families against a simple baseline that predicts the majority outcome.',
            'Selected F-beta with beta = 0.5 as the objective, so precision counts for more than recall.',
            'Tuned the chosen boosting model with cross-validated search over its learning rate, depth and estimator count.',
          ]}
        />
        <DiagramFigure
          caption="The evaluation path. The split happens before any transformation is fitted, so nothing the model is scored on has influenced how it was prepared."
        >
          <Flow
            alt="Profile, then transform, then split, then benchmark, then tune, ending at a selected model."
            stages={[
              { name: 'Profile', note: 'skew, balance' },
              { name: 'Transform', note: 'log, encode, scale' },
              { name: 'Split', note: 'train / test' },
              { name: 'Benchmark', note: 'model families' },
              { name: 'Tune', note: 'cross-validated' },
            ]}
          />
        </DiagramFigure>
      </Section>

      <Section title="Why F0.5, and not accuracy">
        <p>
          Accuracy is the wrong instrument for this decision. The two mistakes a model can make do not cost the
          same thing. A false positive spends a letter, an envelope and a follow-up on someone who was never
          going to give. A false negative misses a prospect who might have. When a campaign is budget-limited,
          the first is the cost being actively managed.
        </p>
        <p>
          F-beta with beta = 0.5 expresses precisely that: it blends precision and recall while weighting
          precision twice as heavily. Choosing it up front, rather than reporting whichever metric flattered the
          final model, is what makes the comparison below meaningful.
        </p>
      </Section>

      <Section title="Evaluation">
        <CompareTable
          caption="Boosting classifier, before and after cross-validated tuning"
          head={['Model', 'Accuracy', 'F0.5']}
          rows={[
            ['Tuned boosting model', '85.68%', '0.7223'],
            ['Untuned boosting model', '84.83%', '0.7029'],
          ]}
          highlight={0}
        />
        <p>
          Tuning moved accuracy by 0.85 percentage points and F0.5 by 0.0194. Those are small numbers, and the
          honest reading is that the transformation and encoding work did most of the lifting; the search
          confirmed the model family rather than rescuing it. On a large outreach list a precision gain of that
          size still translates into a measurable number of letters not wasted, which is the only unit the
          decision is really denominated in.
        </p>
      </Section>

      <Section title="Findings">
        <Finding
          n={1}
          observed="The precision-weighted score improved from 0.7029 to 0.7223 after tuning, while accuracy barely moved."
          meaning="The two metrics answer different questions. Reporting accuracy alone would have made the tuning look pointless, when what improved was exactly the thing the campaign cares about."
        />
        <Finding
          n={2}
          observed="Capital-gain and capital-loss are near zero for most records and very large for a few."
          meaning="Untransformed, those two features would have driven the model. The preparation step is not housekeeping here; it changes which signal the model is able to see."
        />
        <Finding
          n={3}
          observed="The target is a census income threshold, not a donation record."
          meaning="Whatever the score, the model ranks people by predicted earnings. Treating that ranking as generosity is a leap the data cannot support."
        />
      </Section>

      <Section title="What the evidence supports">
        <p>
          The result supports using the model to produce a prioritized contact list for a budget-limited
          campaign, reviewed by a person, and evaluated afterwards against what people actually gave. It does
          not support excluding anyone from outreach, and it does not support presenting a predicted income
          band as a fact about an individual.
        </p>
      </Section>

      <Limits
        items={[
          'Income is only a proxy for potential donor capacity and does not measure willingness to donate.',
          'Demographic targeting can reinforce historical inequities. A real deployment would need consent, fairness analysis across the protected attributes present in the data, and policy review before it touched a live list.',
          'The model outputs a score, not a calibrated probability. Any threshold used to decide who to contact would need to be set and reviewed deliberately.',
          'The exercise ends at model selection. It was never evaluated against real campaign outcomes, which is the only test that would show whether the ranking works.',
          'This is a guided project. The dataset, the framing and the objective come from the CharityML exercise; the analysis and implementation are mine.',
        ]}
      />

      <Section title="Tech stack">
        <TechStack
          items={[
            'Python',
            'pandas',
            'NumPy',
            'scikit-learn',
            'Gradient boosting',
            'Cross-validated grid search',
            'One-hot encoding',
            'Feature scaling',
          ]}
        />
      </Section>

      <Section title="My contribution and takeaway">
        <p>
          The exercise supplies the dataset and the business framing. The exploratory analysis, the
          transformation decisions, the model comparison, the choice of objective and the tuning are mine.
        </p>
        <p>
          What stayed with me was choosing the metric before running the models. It is a small discipline and it
          removes an entire category of self-deception, because you can no longer pick the number that makes the
          work look best once you have seen all of them.
        </p>
      </Section>
    </CaseStudy>
  );
}
