import CaseStudy, {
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
import { StarSchema } from './Diagrams';

export default function KsaDiscovery() {
  return (
    <CaseStudy slug="interactive-saudi-arabia-discovery">
      <Section title="Executive summary">
        <Summary
          problem="Regional and cultural content is usually published as pages, which makes it readable once and impossible to search, filter or maintain."
          approach="Modeled the content relationally, served it through server-rendered pages with parameterised queries, and gave editors a full create, read, update and delete workflow over the same model."
          result="An Arabic-first, right-to-left platform where a visitor can search and filter regions and heritage content, and an editor can maintain it without touching markup."
          limitation="This is coursework, not an operated service. It demonstrates the data model and the workflow rather than production hosting, backup or moderation."
        />
      </Section>

      <Section title="Business question">
        <Question>
          How should regional and cultural content be modeled so an Arabic-first audience can browse it and an
          editor can maintain it?
        </Question>
      </Section>

      <Section title="Content model">
        <p>
          The decision that shapes everything else is treating a region, a landmark and a media item as related
          records rather than as sections of a page. Once they are records, search is a query, filtering is a
          predicate, and adding a new landmark is a row rather than a deployment.
        </p>
        <DiagramFigure caption="Content as records. Search, filters and the editor workflow are all reads and writes against the same relational model.">
          <StarSchema
            fact="Content Item"
            grain="one row per entry"
            dims={[
              { label: 'Region', note: 'geography' },
              { label: 'Category', note: 'heritage type' },
              { label: 'Media', note: 'gallery images' },
              { label: 'Editor', note: 'CRUD workflow' },
            ]}
          />
        </DiagramFigure>
      </Section>

      <Section title="Building for Arabic first">
        <p>
          Right-to-left is not a stylesheet flag applied at the end. It changes reading order, the direction of
          navigation and pagination, which side a label sits on, how mixed Arabic and Latin strings resolve, and
          where an icon that implies direction should point. Designing for it from the start is materially
          different from translating a left-to-right layout afterwards, and it is the part of this project that
          transferred most usefully to later work.
        </p>
        <Pending id="ksa-ui" />
      </Section>

      <Section title="Approach">
        <Steps
          items={[
            'Designed a relational content model for regions, heritage entries and their media.',
            'Served pages from the database rather than from static markup, so one template renders any entry.',
            'Used prepared statements for every query that touches user input, and escaped output at the point of render.',
            'Implemented search and category filtering as queries over the model.',
            'Built an administrative workflow covering create, read, update and delete.',
            'Laid out the interface right-to-left from the first screen, including a dark theme.',
          ]}
        />
      </Section>

      <Section title="Findings">
        <Finding
          n={1}
          observed="Moving content into a relational model made search and filtering fall out of the existing queries."
          meaning="Features that would have been separate work on a page-based site were consequences of the data model instead."
        />
        <Finding
          n={2}
          observed="Parameterised statements and output escaping were applied to every input path, not only to the login form."
          meaning="Injection and cross-site scripting are properties of the boundary, not of a page. Applying the rule selectively is the same as not applying it."
        />
        <Finding
          n={3}
          observed="Right-to-left layout affected navigation, pagination and mixed-script strings, not just text alignment."
          meaning="Treating RTL as a late styling concern would have produced a translated left-to-right site rather than an Arabic-first one."
        />
      </Section>

      <Limits
        items={[
          'Academic coursework, completed individually. It was built to demonstrate the model and the workflow, and it has not been operated as a live service.',
          'There is no public demo link on this page: the original deployment is offline. A dead button would be worse than none.',
          'The security work covers the boundaries the project handles: parameterised queries and escaped output. It is not a full application security review.',
          'Content accuracy is inherited from its sources and was not independently verified as part of the build.',
        ]}
      />

      <Section title="Tech stack">
        <TechStack
          items={['PHP', 'MySQL', 'JavaScript', 'Prepared statements', 'Responsive RTL layout', 'CRUD workflows']}
        />
      </Section>

      <Section title="Project context">
        <p>
          University coursework for a web technologies course, completed individually: the design,
          implementation, testing and documentation are all mine.
        </p>
      </Section>

      <Section title="Where this sits">
        <p>
          This lives in the technical archive rather than among the featured case studies. It is real evidence of
          relational modeling and product foundations, and it is honestly not one of the data-role case studies:
          the interesting work here is the schema and the interface, not analysis.
        </p>
      </Section>
    </CaseStudy>
  );
}
