import CaseStudy, { DiagramFigure, Limits, Section, Steps, TechStack } from './CaseStudy';
import { StarSchema } from './Diagrams';

export default function OlistWarehouse() {
  return (
    <CaseStudy slug="olist-data-warehouse">
      <Section title="The problem">
        <p>Raw e-commerce CSVs are not a reporting model. Orders, items, products, and customers need a consistent grain before sales numbers can be trusted.</p>
      </Section>

      <Section title="What I built">
        <p>A local PostgreSQL warehouse for 112,650+ sales records, with an untouched raw layer, four dimensions, and a sales fact table. Each fact represents one order item, protected by a unique order-and-item key.</p>
        <DiagramFigure caption="Four dimensions around fact_sales. The date dimension serves five date roles, including purchase and delivery.">
          <StarSchema fact="fact_sales" grain="one row per order item" dims={[
            { label: 'Customer', note: 'surrogate key' },
            { label: 'Product', note: 'translated category' },
            { label: 'Seller', note: 'location' },
            { label: 'Date', note: 'five date roles' },
          ]} />
        </DiagramFigure>
        <Steps items={[
          'Profiled nine source tables and defined the order-item grain.',
          'Loaded dimensions and resolved surrogate keys with SQL INSERT … SELECT transformations.',
          'Checked null keys, duplicates, orphan customers, negative values, and source-to-warehouse row counts.',
          'Compared date-filtered query plans with EXPLAIN ANALYZE and added an index on purchase_date_key.',
          'Published reusable monthly-sales and customer-revenue views.',
        ]} />
      </Section>

      <Section title="The result">
        <p>All five quality checks passed in the documented September 2026 run. Source and fact row counts matched. Reusable views support monthly revenue and customer-level reporting without repeating the joins.</p>
        <p>The local indexing comparison reduced query time by approximately 85%. The repository contains the date-filtered EXPLAIN ANALYZE queries; the complete timing trace is not published.</p>
      </Section>

      <Limits title="Current scope" items={[
        'A local, full-reload warehouse. Incremental loading and slowly changing dimensions are future work.',
        'Payments and reviews are outside the current fact model. No production-scale performance claim is made.',
      ]} />
      <TechStack items={['PostgreSQL', 'SQL', 'DBeaver', 'Dimensional Modeling', 'Data Quality', 'EXPLAIN ANALYZE']} />
    </CaseStudy>
  );
}
