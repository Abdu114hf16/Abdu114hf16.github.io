import CaseStudy, {
  DiagramFigure,
  Finding,
  Limits,
  Note,
  Question,
  Section,
  Steps,
  Summary,
  TechStack,
} from './CaseStudy';
import { Flow } from './Diagrams';

export default function MelbourneSegmentation() {
  return (
    <CaseStudy slug="melbourne-housing-segmentation">
      <Section title="Executive summary">
        <Summary
          problem="A housing dataset describes properties with numbers and with categories at the same time, and most clustering methods quietly assume everything is a number."
          approach="Followed a CRISP-DM workflow, prepared the mixed numerical and categorical features honestly, and evaluated candidate cluster counts using a distance measure built for mixed data."
          result="A three-cluster solution that separates into interpretable Premium, Family and Affordable segments, each defended by its own feature profile."
          limitation="Clusters describe structure in this dataset. They are not market categories that exist independently of the preprocessing choices that produced them."
        />
        <Note>
          Completed as a team project for university coursework. The account below describes the analysis as
          delivered by the group.
        </Note>
      </Section>

      <Section title="Business question">
        <Question>
          Does the Melbourne housing market split into groups an analyst can actually name and act on, rather
          than groups an algorithm merely reports?
        </Question>
      </Section>

      <Section title="Why mixed-type clustering">
        <p>
          The dataset holds roughly 34,000 property records combining continuous attributes such as price, land
          size and room counts with categorical ones such as property type and selling method. The obvious move
          is to one-hot encode the categories and run k-means over everything, and it is the wrong one: once a
          category becomes a set of zeros and ones, Euclidean distance treats "townhouse versus house" as a
          numeric gap that can be traded off against a difference in square metres. It cannot.
        </p>
        <p>
          Using a distance measure designed for mixed data keeps the two kinds of attribute in their own terms:
          numeric features compared by scaled difference, categorical features compared by match or mismatch.
          The clusters that come out of that are groups of similar properties rather than groups of similar
          encodings.
        </p>
        <DiagramFigure caption="The CRISP-DM path this followed. Interpretation is a stage, not an afterthought: a cluster nobody can describe is not a result.">
          <Flow
            alt="Business understanding, data understanding, preparation, clustering, then interpretation of each cluster's profile."
            stages={[
              { name: 'Understand', note: 'market question' },
              { name: 'Profile', note: 'missing, outliers' },
              { name: 'Prepare', note: 'mixed features' },
              { name: 'Cluster', note: 'k candidates' },
              { name: 'Interpret', note: 'profile each' },
            ]}
          />
        </DiagramFigure>
      </Section>

      <Section title="Approach">
        <Steps
          items={[
            'Profiled missing values, outliers, category distributions and numerical ranges before deciding anything.',
            'Prepared the numerical and categorical features together rather than forcing the categories into numbers.',
            'Tested several candidate cluster counts instead of assuming one.',
            'Evaluated separation using a distance measure appropriate to mixed data.',
            'Interpreted every retained cluster from its own feature profile, and named it only after that profile justified the name.',
          ]}
        />
      </Section>

      <Section title="The three segments">
        <p>
          The retained solution holds three groups. A Premium segment concentrates the higher-priced, larger
          properties. A Family segment sits in the middle on price with the room and land profile that implies.
          An Affordable and compact segment holds the smaller, lower-priced stock, weighted toward property
          types that differ from the other two rather than simply being cheaper versions of them.
        </p>
        <p>
          The names came last. Each one is a label for a profile that was already visible in the cluster's
          feature summary, which is the only way a segment name is worth anything: if the profile does not
          support the word, the word is decoration.
        </p>
      </Section>

      <Section title="Findings">
        <Finding
          n={1}
          observed="Three clusters produced clearly distinguishable feature profiles; adding more split those profiles without adding interpretable structure."
          meaning="Three is the point where the solution stays explainable to someone who has to use it. A higher count scores differently but stops describing a market anyone can act on."
        />
        <Finding
          n={2}
          observed="The segments differ in property type composition, not only in price level."
          meaning="They are genuinely different kinds of stock rather than three price bands of the same thing, which is what makes the segmentation useful at all."
        />
        <Finding
          n={3}
          observed="Preprocessing choices measurably moved cluster membership."
          meaning="The segmentation is a property of the data and the preparation together. Reporting it without the preparation would overstate how inevitable the result is."
        />
      </Section>

      <Limits
        items={[
          'Clusters describe patterns in the data. They do not prove anything causal about the market and they do not predict future prices.',
          'Names such as Premium are interpretations. They are supported by the cluster profiles and should be read as summaries of those profiles, not as market definitions.',
          'Results depend on preprocessing and feature selection. A different treatment of outliers or a different feature set would produce different groups.',
          'The dataset covers a specific market over a specific window. Nothing here transfers to another city without being refit and re-evaluated.',
          'This was a team project. The individual split of tasks is not itemised here because it has not been documented in a form worth publishing as fact.',
        ]}
      />

      <Section title="Tech stack">
        <TechStack items={['Python', 'pandas', 'Mixed-type clustering', 'Gower distance', 'CRISP-DM']} />
      </Section>
    </CaseStudy>
  );
}
