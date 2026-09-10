import CaseStudy, {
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
import { Flow, StarSchema } from './Diagrams';

export default function IncomeInflation() {
  return (
    <CaseStudy slug="income-inflation-purchasing-power">
      <Section title="Executive summary">
        <Summary
          problem="Reported income keeps rising while people describe being worse off. A report that shows only nominal earnings cannot say which of those is the real story."
          approach="Ingested workforce, earnings and inflation data from local files, cloud storage and the Federal Reserve Economic Data service, conformed them into a star schema on a shared date dimension, and built measures for nominal income, inflation conditions, workforce share and sector comparison."
          result="Nominal income rose while purchasing power weakened through the higher-inflation stretches of the data, where inflation peaked at 13.55%."
          limitation="The model is descriptive. It shows that these series moved together; it does not establish that one caused the other."
        />
      </Section>

      <Section title="Business question">
        <Question>
          How do inflation and labor-market composition change the interpretation of income growth across time
          and sectors?
        </Question>
        <p>
          Two questions hide inside that one. The first is temporal: does a raise mean more when prices are
          moving faster than it is? The second is compositional: when an average is quoted across a workforce,
          how much of that average is really being set by whichever sectors happen to employ the most people?
        </p>
      </Section>

      <Section title="Data and integration">
        <p>
          The subject is the United States, and the two halves of the data are not the same shape. That
          difference is the single most important thing to hold on to while reading anything below.
        </p>
        <p>
          Inflation is continuous and annual, running from 1960 to 2024. It comes from one series,
          FPCPITOTLZGUSA, published by the World Bank and retrieved through the Federal Reserve Economic Data
          service, expressed as an annual percentage and not seasonally adjusted.
        </p>
        <p>
          Industry earnings and job growth are not continuous at all. They are snapshots at four points: 1990,
          2000, 2010 and 2020. So any statement here that places a sector next to an inflation rate is anchored
          to one of those four years. There is no annual industry series behind it, and the dashboard is built
          so that four points cannot be mistaken for a line drawn through sixty-five.
        </p>
        <p>
          Three kinds of source had to end up in the same model: workforce and earnings data held locally,
          additional files in cloud storage, and the inflation series above. They did not agree about anything
          structural. Dates were formatted differently, categories were named differently, and measures arrived
          with different data types and different period grains.
        </p>
        <p>
          Conforming them was most of the work. Dates were standardised onto a single date dimension so any
          series could be placed on the same timeline as any other; category values were mapped to a shared
          vocabulary so a sector name meant the same thing whichever file it came from; and numeric types were
          fixed at load so an aggregation could not silently fall back to text.
        </p>
        <DiagramFigure
          caption="From three unrelated sources to one model. The conform step is where dates, categories and types stop disagreeing."
        >
          <Flow
            alt="Local files, cloud storage and the FRED service are ingested, cleaned, conformed to shared dimensions, and modeled into a star schema."
            stages={[
              { name: 'Ingest', note: 'local, cloud, FRED' },
              { name: 'Clean', note: 'types, nulls' },
              { name: 'Conform', note: 'dates, categories' },
              { name: 'Model', note: 'star schema' },
            ]}
          />
        </DiagramFigure>
      </Section>

      <Section title="Analytical design">
        <p>
          A fact table for jobs and earnings sits at the centre, at one row per sector and period. Inflation
          joins through the same date dimension rather than being pasted alongside as a column, which is what
          makes it possible to ask "what did earnings look like only when inflation was above four percent"
          without rebuilding the query each time.
        </p>
        <DiagramFigure caption="The dimensional model. Inflation is not a column on the fact table; it reaches the analysis through the shared date dimension.">
          <StarSchema
            fact="Jobs & Earnings"
            grain="sector by period"
            dims={[
              { label: 'Date', note: 'shared timeline' },
              { label: 'Sector', note: 'conformed names' },
              { label: 'Inflation', note: 'rate by period' },
              { label: 'Measure', note: 'nominal, share' },
            ]}
          />
        </DiagramFigure>
      </Section>

      <Section title="Approach">
        <Steps
          items={[
            'Ingested local, cloud-hosted and public economic data into one workspace.',
            'Standardised dates, measures, category names and data types across the three sources.',
            'Built a dimensional model linking jobs, earnings, inflation and time through shared dimensions.',
            'Created measures for nominal income, inflation conditions, workforce share and comparative sector performance.',
            'Designed an overview page and drill-down pages so a claim about a sector can be checked against the periods behind it.',
          ]}
        />
      </Section>

      <Section title="Findings">
        <Pending id="ii-overview" />
        <Finding
          n={1}
          observed="Nominal income rose across the analyzed period, while inflation in the same data peaked at 13.55%."
          meaning="Income growth read on its own overstates how much better off earners became. The two series have to be read together or the report says the opposite of what happened."
        />
        <Finding
          n={2}
          observed="Across the snapshot years where inflation exceeded 4%, Utilities and Management showed the highest average compensation."
          meaning="Sector rankings are not stable across conditions. This is a comparison between snapshot years, not a trend, and it says which sectors looked strongest in those particular years rather than which held up over time."
        />
        <Pending id="ii-sectors" />
        <Finding
          n={3}
          observed="Government and Healthcare together accounted for more than 35% of the tracked workforce."
          meaning="Any overall average is weighted heavily by those two sectors. Quoting a workforce-wide figure without saying that is a composition effect presented as a trend."
        />
      </Section>

      <Section title="Practical use">
        <p>
          The model is useful for framing a compensation or planning conversation: it puts a nominal figure next
          to the inflation conditions it was earned under, and it makes the workforce composition behind an
          average visible instead of implicit. It is not a forecast, and it should not be used to argue that a
          particular policy produced a particular outcome.
        </p>
        <Note>
          Every figure on this page describes the United States, over 1960 to 2024 for inflation and over the
          1990, 2000, 2010 and 2020 snapshots for industry. Quoting one without the other is how a reader ends
          up believing something the data does not say.
        </Note>
      </Section>

      <Limits
        items={[
          'This is a descriptive dashboard. Nothing in it identifies a causal effect, and the co-movement of two series is not evidence that one drove the other.',
          'Nominal and inflation-adjusted values are different things and are kept distinct throughout. Any comparison across periods should state which of the two it is using.',
          'Sector averages are sensitive to workforce composition, which changes over the period. A shift in who is employed can move an average with no individual receiving a raise.',
          'The two halves of the data have different coverage. Inflation is annual across 1960 to 2024; industry earnings and job growth exist only at 1990, 2000, 2010 and 2020. A sector comparison is a statement about one of those four years, never about a continuous trend.',
          'United States only. Nothing here transfers to another economy, and the inflation series is a national aggregate that says nothing about how prices moved for any particular household.',
          'The inflation series is public and revised over time. A figure quoted here reflects the vintage of the data at the time the model was built, and FRED will serve a newer one.',
        ]}
      />

      <Section title="Tech stack">
        <TechStack
          items={[
            'Power BI',
            'Power Query',
            'DAX',
            'Star-schema modeling',
            'Cloud storage ingestion',
            'Federal Reserve Economic Data',
          ]}
        />
      </Section>

      <Section title="Takeaway">
        <p>
          The analysis that mattered was not any single chart. It was the decision to give inflation its own
          place in the model rather than treating it as an annotation on an income chart, because that is what
          turned "income went up" into a question the dashboard could actually answer.
        </p>
      </Section>
    </CaseStudy>
  );
}
