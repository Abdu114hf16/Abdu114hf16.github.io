import CaseStudy, {
  CompareTable,
  DiagramFigure,
  Finding,
  Limits,
  Pending,
  Question,
  Section,
  Steps,
  Summary,
  TechStack,
} from './CaseStudy';
import { BarSet } from './Diagrams';

export default function SmsSpam() {
  return (
    <CaseStudy slug="sms-spam-model-comparison">
      <Section title="Executive summary">
        <Summary
          problem="A spam filter has two ways to fail, and they are not equally annoying: letting spam through is a nuisance, while blocking a real message can lose something that mattered."
          approach="Represented 5,572 messages as bag-of-words features, then compared a probabilistic text classifier against random-forest, bagging and boosting approaches on accuracy, precision, recall and F1 rather than accuracy alone."
          result="The probabilistic classifier gave the best balance at 98.9% accuracy, 97.2% precision, 94.1% recall and 0.956 F1."
          limitation="The dataset is small and fixed in time, so these numbers describe this corpus rather than the spam language a filter would meet today."
        />
      </Section>

      <Section title="Business question">
        <Question>
          Which classifier should a messaging filter actually ship, once you stop reading accuracy alone and
          start weighing a missed spam against a blocked friend?
        </Question>
      </Section>

      <Section title="Data and representation">
        <p>
          The corpus holds 5,572 SMS messages labelled spam or legitimate, and it is imbalanced: legitimate
          messages heavily outnumber spam. That imbalance is why accuracy is misleading on its own. A model that
          simply never predicts spam already scores well above 80% and is completely useless.
        </p>
        <p>
          Each message was converted into a bag-of-words representation, which counts term occurrences and
          discards order. It is a deliberately plain representation, and part of the point of the comparison is
          how far it gets: the differences below come from the classifiers, because every one of them sees the
          same features.
        </p>
      </Section>

      <Section title="Approach">
        <Steps
          items={[
            'Labelled and profiled the corpus, including the spam-to-legitimate balance.',
            'Converted message text into bag-of-words features.',
            'Split into training and test sets before fitting anything.',
            'Trained a probabilistic text classifier as the reference model.',
            'Trained random-forest, bagging and boosting models on the identical feature set.',
            'Scored all four on accuracy, precision, recall and F1 together, so no single number could decide it.',
          ]}
        />
      </Section>

      <Section title="Evaluation">
        <CompareTable
          caption="Four approaches, same features, same test set"
          head={['Approach', 'Accuracy', 'Precision', 'Recall', 'F1']}
          rows={[
            ['Probabilistic text classifier', '0.989', '0.972', '0.941', '0.956'],
            ['Random forest', '0.980', '1.000', '0.849', '0.918'],
            ['Bagging', '0.976', '0.918', '0.903', '0.910'],
            ['Boosting', '0.927', '0.957', '0.476', '0.635'],
          ]}
          highlight={0}
        />
        <p>
          Read the accuracy column alone and all four models look broadly similar, spanning six percentage
          points. Read the recall column and they are not remotely the same system. That gap is the whole
          finding.
        </p>
        <Pending id="sms-confusion" />
        <DiagramFigure caption="Recall, the share of actual spam each model caught. Accuracy hid a model that misses more than half of it.">
          <BarSet
            alt="Recall by model: probabilistic classifier 94.1 percent, bagging 90.3 percent, random forest 84.9 percent, boosting 47.6 percent."
            max={100}
            suffix="%"
            highlight={0}
            rows={[
              { label: 'Probabilistic', value: 94.1, display: '94.1%' },
              { label: 'Bagging', value: 90.3, display: '90.3%' },
              { label: 'Random forest', value: 84.9, display: '84.9%' },
              { label: 'Boosting', value: 47.6, display: '47.6%' },
            ]}
          />
        </DiagramFigure>
      </Section>

      <Section title="Findings">
        <Finding
          n={1}
          observed="The random forest reached perfect precision, 1.000, but recall of only 0.849."
          meaning="It never blocked a legitimate message in this test, and it let roughly one spam message in seven through. That is a real product decision, not a worse model."
        />
        <Finding
          n={2}
          observed="Boosting scored 0.927 accuracy with 0.476 recall."
          meaning="It missed more spam than it caught while still looking respectable on accuracy. This is the clearest possible argument for never shipping a single-metric evaluation."
        />
        <Finding
          n={3}
          observed="The simplest model in the comparison produced the best balanced result."
          meaning="On bag-of-words features over short messages, ensemble capacity had nothing left to add. Complexity was not the constraint."
        />
      </Section>

      <Section title="Decision">
        <p>
          Retain the probabilistic classifier for the strongest balance of precision and recall. Select the
          random forest only in a setting where a false positive is substantially more costly than a missed spam
          message, and accept that the trade is roughly one in seven spam messages delivered.
        </p>
      </Section>

      <Limits
        items={[
          'The dataset is small and was collected some time ago. Spam language adapts, so these numbers do not describe current traffic.',
          'A random split can overestimate robustness when a corpus contains near-duplicate messages, which SMS spam corpora commonly do.',
          'Bag-of-words discards word order, so a phrase-level pattern is invisible to every model here equally.',
          'A production filter needs monitoring for drift, adversarial rewording, multilingual input and sender reputation, none of which this comparison covers.',
          'Precision of 1.000 is a property of this test set, not a guarantee. It should be read as "no false positives were observed here".',
        ]}
      />

      <Section title="Tech stack">
        <TechStack
          items={['Python', 'scikit-learn', 'Bag of words', 'Naive Bayes', 'Random forest', 'Bagging', 'Boosting']}
        />
      </Section>

      <Section title="Takeaway">
        <p>
          The project ran in two phases across two repositories, one for the probabilistic baseline and one for
          the ensembles, and it is presented here as a single study because that is what it is: one question,
          four candidate answers, one evaluation. Splitting the story across two write-ups would have hidden the
          only interesting comparison in it.
        </p>
      </Section>
    </CaseStudy>
  );
}
