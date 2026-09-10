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
import { StarSchema } from './Diagrams';
import d from './Diagrams.module.css';

/** The modeled window against the break-even the preferred scenario reaches. */
function Horizon() {
  const x = (year: number) => 44 + (year / 30) * 556;
  const ticks = [0, 5, 10, 15, 20, 25, 30];
  return (
    <svg viewBox="0 0 640 150" role="img" aria-labelledby="horizon-title">
      <title id="horizon-title">
        The model covers years 0 to 20. The preferred 10-year scenario breaks even in year 25, five years past
        the end of the modeled window.
      </title>
      <rect className={d.window} x={x(0)} y="34" width={x(20) - x(0)} height="46" rx="6" />
      <text className={d.windowLabel} x={(x(0) + x(20)) / 2} y="62">
        modeled outlook
      </text>
      <line className={d.axis} x1={x(0)} y1="98" x2={x(30)} y2="98" />
      {ticks.map((t) => (
        <g key={t}>
          <line className={d.tick} x1={x(t)} y1="98" x2={x(t)} y2="104" />
          <text className={d.tickLabel} x={x(t)} y="120">
            {t === 0 ? 'yr 0' : t}
          </text>
        </g>
      ))}
      <line className={d.edge} x1={x(20)} y1="26" x2={x(20)} y2="98" />
      <g>
        <line className={d.breakLine} x1={x(25)} y1="20" x2={x(25)} y2="98" />
        <circle className={d.breakDot} cx={x(25)} cy="98" r="5" />
        <text className={d.breakLabel} x={x(25)} y="14">
          break-even, yr 25
        </text>
      </g>
    </svg>
  );
}

export default function RealEstateLiquidity() {
  return (
    <CaseStudy slug="real-estate-liquidity-scenario-analysis">
      <Section title="Executive summary">
        <Summary
          problem="A real-estate financing plan lived inside a workbook whose tables, periods and calculations disagreed with each other, so nobody could say what the strategy actually implied."
          approach="Profiled the workbook, rebuilt it as a governed dimensional model with explicit measures, reconciled it against the summary sheets, and tested loan-term, rate and down-payment sensitivity."
          result="Of 12 loan-term scenarios, 3 reached break-even and 2 supported meaningful multi-property growth. The 10-year term was the strongest of those."
          limitation="Break-even for that scenario lands in year 25, outside the modeled 20-year window, and rent still covered only 68.1% of the final year's obligations."
        />
        <Note>
          Source data is confidential; the case study presents the analytical process and approved aggregate
          outcomes.
        </Note>
      </Section>

      <Section title="Business question">
        <Question>
          Can rental income progressively replace salary-funded contributions while maintaining enough liquidity
          to support a multi-property growth strategy?
        </Question>
        <p>
          The plan under review assumed that rent from each acquired property would eventually carry the next
          purchase, and that salary contributions were a bridge rather than a permanent subsidy. That is a
          testable claim: it either happens inside the planning horizon or it does not. Nothing in the workbook
          answered it directly, because the figures that would answer it were spread across sheets that did not
          agree.
        </p>
      </Section>

      <Section title="Data and quality">
        <p>
          The source was a single financial workbook produced during cooperative training at Ojoor Business
          Solutions. It mixed detailed yearly records with hand-maintained summary sheets, applied period
          assumptions inconsistently between them, and carried calculations inline rather than as reusable
          logic. Profiling it was the first task, and choosing which version of a number to believe was the
          second.
        </p>
        <p>
          The detailed yearly portfolio table was selected as the analytical source of truth. Reconciliation
          identified a SAR 12,683 difference from the Portfolio Growth summary, a SAR 72 aggregation difference
          in the dashboard summary, and a 35-unit period-basis difference in the NOI comparison. The last value
          is a period/index discrepancy, not a SAR amount. Each was recorded in a data-quality log rather than
          quietly corrected, so a reader of the dashboard can see which figures were reconciled and which were
          simply chosen.
        </p>
        <CompareTable
          caption="The reconciliation log, differences only"
          head={['Check', 'Difference', 'Status', 'Resolution']}
          rows={[
            ['Yearly row count', '0', 'Pass', 'Twenty rows, as expected'],
            ['Annual pocket equals monthly pocket x 12', '0', 'Pass', 'All 20 records reconcile'],
            ['Equity equals value minus loan balance', '0', 'Pass', 'All 20 records reconcile'],
            ['Yearly pocket vs Portfolio Growth summary', 'SAR 12,683', 'Fail', 'Use the detailed yearly table as the source of truth'],
            ['Yearly pocket vs dashboard phase summary', 'SAR 72', 'Warning', 'Rounding or aggregation difference'],
            ['Total out-of-pocket vs summary', 'SAR 12,683', 'Fail', 'Do not use the existing dashboard total'],
            ['Monthly NOI period basis', '35 periods', 'Warning', 'Assumptions counts from Year 0, Portfolio Growth from Year 1'],
          ]}
          highlight={3}
        />
        <p>
          The expected and observed columns are withheld here: the differences are approved for publication, the
          underlying totals are the client's. The last row is the one most worth understanding, because it is
          not a money difference at all. Two sheets counted periods from different starting points, one from
          Year 0 and one from Year 1, so a straight comparison of monthly NOI was always going to be 35 periods
          apart. Reading that as a shortfall would have been the easiest mistake in the whole engagement.
        </p>
      </Section>

      <Section title="Analytical approach">
        <Steps
          items={[
            'Profiled the workbook to identify tables, calculations, mixed structures and inconsistent period assumptions.',
            'Converted the detailed yearly records into a stable analytical fact table at one row per year.',
            'Split the things a scenario varies into their own tables, one each for loan term, interest rate and down payment, so a term could be changed without editing a formula.',
            'Established explicit measures for salary contribution, portfolio value, equity, loan balance, rental NOI, coverage and break-even.',
            'Reconciled the detailed records against the summary sheets and documented every difference in a data-quality log.',
            'Tested interest-rate, down-payment and loan-term sensitivity across 12 scenarios.',
            'Presented an overview dashboard, a scenario-analysis page and an executive summary.',
          ]}
        />
      </Section>

      <Section title="Analytical design">
        <p>
          Moving the logic out of the cells and into a model is what made the scenarios comparable. One fact
          table at a fixed grain, dimensions that describe the terms being varied, and measures written once and
          reused everywhere: change the loan term and every dependent figure follows, instead of a dozen
          formulas needing to be edited in step.
        </p>
        <Pending id="re-overview" />
        <DiagramFigure
          caption="The analytical model. One fact table at 20 rows, one per year, with each thing a scenario varies pushed out into its own table."
        >
          <StarSchema
            fact="Fact_PortfolioYearly"
            grain="20 rows, one per year"
            dims={[
              { label: 'Scenario_LoanTerm', note: 'term, break-even year' },
              { label: 'Scenario_InterestRate', note: 'rate, payment, coverage' },
              { label: 'Scenario_DownPayment', note: 'rate, loan amount' },
            ]}
          />
        </DiagramFigure>
      </Section>

      <Section title="Evaluation">
        <p>
          Twelve loan-term scenarios were run against the same fact table and the same measures. Break-even was
          defined as the first year in which rental income covers the obligations without a salary contribution,
          and a scenario was treated as meaningful growth only if it supported more than a single additional
          property. Three scenarios reached break-even. Two of those represented meaningful growth.
        </p>
        <CompareTable
          caption="The two scenarios that reached both break-even and meaningful growth"
          head={['Loan term', 'Break-even year', 'Monthly surplus at break-even']}
          rows={[
            ['10 years', 'Year 25', 'About SAR 727'],
            ['9 years', 'Year 25', 'About SAR 12'],
          ]}
          highlight={0}
        />
        <p>
          The gap between those two rows is the finding. A one-year difference in loan term moves the monthly
          surplus at break-even from a rounding error to something that could absorb a vacancy or a repair. Both
          scenarios reach break-even in the same year, so the term is not buying time; it is buying headroom.
        </p>
        <Pending id="re-scenarios" />
        <DiagramFigure
          caption="Why the preferred scenario still cannot be called a success: the year it breaks even is five years past the last year the model covers."
        >
          <Horizon />
        </DiagramFigure>
      </Section>

      <Section title="Findings">
        <Finding
          n={1}
          observed="Across the full 20-year outlook the strategy required SAR 1,374,180 in cumulative salary contribution, peaking at SAR 6,771 per month."
          meaning="Salary is not a bridge in this plan. It is a standing input for the whole modeled period, which changes what the strategy is exposed to if income stops."
        />
        <Finding
          n={2}
          observed="Rent covered 68.1% of the final modeled year's obligations."
          meaning="Coverage improves over time but does not converge to self-funding inside the window, so the plan's central premise is not demonstrated by the plan's own numbers."
        />
        <Finding
          n={3}
          observed="Only 3 of 12 loan-term scenarios reached break-even, and only 2 supported more than one additional property."
          meaning="The outcome is highly sensitive to the loan term specifically. Most of the term range does not produce the strategy at all, which makes the choice of term the decision worth modeling."
        />
        <Finding
          n={4}
          observed="The best scenario projects a portfolio value of SAR 3,973,445 by year 20, with break-even in year 25."
          meaning="Asset value grows while liquidity does not. A plan can look successful on a balance sheet and still leave the owner funding it from salary every month."
        />
      </Section>

      <Section title="Recommendation">
        <p>
          Among the meaningful growth options tested, the 10-year loan term provided the strongest break-even
          surplus. However, break-even remained outside the 20-year outlook, final rent coverage reached only
          68.1%, and salary support was still required. The model therefore supports using the scenario as a
          planning baseline, not as an automatic investment recommendation, and calls for additional liquidity
          reserves, reconciliation of the source differences, and stress testing before a real decision.
        </p>
      </Section>

      <Limits
        items={[
          "Every output depends on the source workbook's own assumptions. The model made those assumptions explicit and testable; it did not independently verify them.",
          'These are forecasts, not returns. A 20-year projection compounds every assumption it starts from.',
          'Break-even beyond the analysis horizon carries materially higher uncertainty than anything inside it, which is exactly why the year-25 result is presented as a limitation rather than a result.',
          'Taxes, vacancy, maintenance shocks, refinancing and market-value uncertainty are represented only to the extent the source model represents them.',
          'The source data is confidential, so this analysis is not publicly reproducible. What is published here is the process and the approved aggregate outcomes.',
        ]}
      />

      <Section title="Tech stack">
        <TechStack
          items={['Power BI', 'Power Query', 'DAX', 'Dimensional modeling', 'Excel', 'Data-quality logging']}
        />
      </Section>

      <Section title="My contribution and takeaway">
        <p>
          This was my work during cooperative training: the profiling, the model, the measures, the
          reconciliation log and the three dashboard pages. The result that mattered was not the dashboard. It
          was being able to tell a stakeholder that the plan they had already decided on does not break even
          inside the window they were planning for, and to show the reconciliation log that made that statement
          defensible.
        </p>
        <p>
          The lasting lesson was about the log. Three differences between the detailed table and the summaries
          were small enough to ignore, and ignoring them would have been the fastest path to a finished
          dashboard. Writing them down instead is what let the final number be trusted, because anyone could see
          which figure had been chosen and why.
        </p>
      </Section>
    </CaseStudy>
  );
}
