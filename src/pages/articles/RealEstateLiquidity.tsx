import CaseStudy, { DiagramFigure, Note, Pending, Section, TechStack } from './CaseStudy';
import { StarSchema } from './Diagrams';
import d from './Diagrams.module.css';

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
      <text className={d.windowLabel} x={(x(0) + x(20)) / 2} y="62">modeled outlook</text>
      <line className={d.axis} x1={x(0)} y1="98" x2={x(30)} y2="98" />
      {ticks.map((tick) => (
        <g key={tick}>
          <line className={d.tick} x1={x(tick)} y1="98" x2={x(tick)} y2="104" />
          <text className={d.tickLabel} x={x(tick)} y="120">{tick === 0 ? 'yr 0' : tick}</text>
        </g>
      ))}
      <line className={d.edge} x1={x(20)} y1="26" x2={x(20)} y2="98" />
      <g>
        <line className={d.breakLine} x1={x(25)} y1="20" x2={x(25)} y2="98" />
        <circle className={d.breakDot} cx={x(25)} cy="98" r="5" />
        <text className={d.breakLabel} x={x(25)} y="14">break-even, yr 25</text>
      </g>
    </svg>
  );
}

export default function RealEstateLiquidity() {
  return (
    <CaseStudy slug="real-estate-liquidity-scenario-analysis">
      <Section title="Overview">
        <p>Rebuilt fragmented financial data as a Power BI model for liquidity, portfolio performance, and financing analysis during cooperative training at Ojoor Business Solutions.</p>
      </Section>

      <Section title="Data model">
        <p>Profiled source inconsistencies, reconciled totals, and modeled one row per year with separate financing dimensions.</p>
        <Pending id="re-overview" />
        <DiagramFigure caption="A yearly portfolio fact table with loan-term, interest-rate, and down-payment dimensions.">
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

      <Section title="Results">
        <p>Compared 12 loan-term scenarios. The 10-year term offered the strongest meaningful-growth option, but break-even remained in year 25, beyond the 20-year outlook. Final-year rent coverage reached 68.1%.</p>
        <Pending id="re-scenarios" />
        <DiagramFigure caption="Break-even falls five years beyond the modeled window.">
          <Horizon />
        </DiagramFigure>
      </Section>

      <Note>Forecasts depend on the source assumptions. Source data is confidential.</Note>
      <TechStack items={['Power BI', 'Power Query', 'DAX', 'Dimensional Modeling']} />
    </CaseStudy>
  );
}
