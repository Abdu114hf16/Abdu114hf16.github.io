import CaseStudy, {
  Finding,
  Limits,
  Note,
  Question,
  Section,
  Summary,
  TechStack,
} from './CaseStudy';
import Gallery from '../../components/Gallery';

export default function Eventia() {
  return (
    <CaseStudy
      slug="eventia"
      hero={{ src: '/img/hero-eventia.webp', alt: 'Eventia platform interface', w: 1600, h: 896 }}
    >
      <Section title="Executive summary">
        <Summary
          problem="Running an event means moving between spreadsheets, chat apps, a separate government licensing portal and disconnected dashboards, with no single record of where anything stands."
          approach="One role-based platform over one data model, with the official licensing workflow built into the same system that manages the event."
          result="A working platform covering planning, licensing, vendor and attendee coordination, messaging and analytics, deployed and running."
          limitation="A graduation project delivered by a university team. It demonstrates the workflow end to end; it has not been operated at production scale."
        />
        <Note>
          Eventia is a graduation project delivered by a four-person university team. This write-up describes
          the system as built; my own contribution is set out at the end.
        </Note>
      </Section>

      <Section title="Business question">
        <Question>
          Can one platform carry an event from official licensing through to live analytics, for organizers,
          vendors, attendees and the authorities at the same time?
        </Question>
      </Section>

      <Section title="The workflow, not the feature list">
        <p>
          An event passes through many hands before, during and after it happens. Organizers plan it, vendors
          deliver parts of it, attendees take part, and an authority licenses it. Each group tends to work in its
          own tool, so status is hard to track and the compliance steps that make an event legal happen far away
          from where the event is actually managed.
        </p>
        <p>
          Eventia's answer is that every role signs into a view shaped for it, with its own permissions, while
          all of them read and write the same underlying records. Licensing is the part that matters most: the
          platform walks an organizer through the official workflow of the Saudi Conventions and Exhibitions
          General Authority inside the system that already holds the event, instead of sending them to a
          separate portal and back.
        </p>
        <p>
          Around that sit the supporting pieces. In-app messaging keeps the roles in sync, analytics turn
          day-to-day activity into something an organizer can read, and an AI assistant answers questions that
          would otherwise need a manual or a support desk. The assistant is one supporting feature among
          several, not the product.
        </p>
      </Section>

      <Section title="Data and access model">
        <p>
          The interesting engineering is the permission model. Four role types with genuinely different rights
          over the same records means access has to be enforced at the data layer rather than by hiding buttons,
          and that in turn shapes how the relational schema is organised: an event, its licence application, its
          vendors and its attendees are related records with different visibility rather than one document.
        </p>
      </Section>

      <Section title="Screens">
        <Gallery
          items={[
            { src: '/img/eventia-1.webp', alt: 'Eventia platform interface showing the event view', w: 960, h: 1280 },
            { src: '/img/eventia-2.webp', alt: 'Eventia dashboard and management view', w: 960, h: 1280 },
          ]}
        />
      </Section>

      <Section title="Findings">
        <Finding
          n={1}
          observed="Bringing licensing inside the platform removed the step where an organizer leaves the system and returns with a status nobody else can see."
          meaning="The compliance workflow was the integration worth building. It is the point where information was being lost, not merely a feature that was missing."
        />
        <Finding
          n={2}
          observed="Four roles with different rights over shared records forced access control into the data layer."
          meaning="Role-based design is a schema decision before it is a UI decision. Enforcing it in the interface alone would have left every record reachable."
        />
        <Finding
          n={3}
          observed="The AI assistant answers questions about the platform; it does not make or approve anything."
          meaning="Scoping it that way is deliberate. An assistant with authority over a licensing workflow would need a review and audit story this project does not have."
        />
      </Section>

      <Limits
        items={[
          'A graduation project, delivered by a team. It has not been operated at production scale, and nothing here reports uptime, load or incident behaviour.',
          'The licensing workflow models the official process as it was understood during the project. It is not an authorised integration with the authority.',
          'The AI assistant is a supporting feature. Its answers were not evaluated against a benchmark, and it holds no decision authority in the workflow.',
          'The demo runs on a student deployment that is moving to a new host. If your browser warns about its certificate before the platform loads, that move has not landed yet.',
        ]}
      />

      <Section title="Tech stack">
        <TechStack items={['Django', 'Python', 'MySQL', 'JavaScript', 'Gemini API', 'Resend', 'HTML', 'CSS']} />
      </Section>

      <Section title="My contribution">
        <p>
          Within the four-person graduation-project team, my contribution focused on backend and
          relational-database development and on supporting the integration of the Gemini-powered AI assistant.
          I collaborated with the team to connect these components to the platform's multi-role event-management
          workflows.
        </p>
      </Section>

      <Section title="Takeaway">
        <p>
          Eventia was the largest system I have worked on, and it stretched me in ways earlier projects did not:
          designing in permissions and trust boundaries rather than features, building a mandatory compliance
          step into a product instead of around it, and carrying something from an idea to a deployed system
          with other people. The last of those was the real lesson. Dividing the work, keeping a shared picture
          of it and finishing together is a different skill from building alone.
        </p>
      </Section>
    </CaseStudy>
  );
}
