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
import { Flow } from './Diagrams';

export default function ArabicOcrSpeech() {
  return (
    <CaseStudy slug="arabic-numeral-ocr-speech">
      <Section title="Executive summary">
        <Summary
          problem="Reading a number aloud in Arabic is not a lookup. The spoken form depends on magnitude, on grammatical agreement, and on how the parts of the number combine."
          approach="Built an Arabic right-to-left interface that accepts a number typed directly or extracted from an uploaded image, parses both Arabic-Indic and Western digit characters, and composes the spoken form from local audio segments."
          result="A working prototype for values from 0 to 1,000,000, with the composition rules handled rather than a fixed set of recordings."
          limitation="No recognition benchmark exists for the image path, and that path depends on an external service, so it is presented as untested rather than as a feature."
        />
        <Note>
          This is a prototype. The image-extraction path sends the uploaded image to an external backend, which
          means the image leaves the browser. A production version must disclose that behaviour in the interface
          or disable image upload entirely.
        </Note>
      </Section>

      <Section title="Business question">
        <Question>
          Can a number be read aloud correctly in Arabic when it arrives as a photograph rather than as text a
          program can already parse?
        </Question>
      </Section>

      <Section title="What it actually does">
        <p>
          The composition problem is the interesting half. A number up to 1,000,000 cannot be covered by
          recording every value, so the spoken output is assembled from segments according to the structure of
          the number: the units, the tens, the hundreds and the scale words, joined in the order Arabic requires.
        </p>
        <p>
          The recognition half is the honest half. Digits can arrive as Arabic-Indic characters or as Western
          ones, and the parser accepts both, but the extraction itself happens in an external service the
          prototype calls out to. Whatever that service returns is what gets spoken.
        </p>
        <Pending id="ocr-ui" />
        <DiagramFigure caption="Two input paths converge on one parser. Only the upper path is fully contained in the prototype; the lower one depends on a service outside it.">
          <Flow
            alt="A number is either typed directly or extracted from an uploaded image by an external service, then parsed, then composed into audio segments and played."
            stages={[
              { name: 'Input', note: 'typed or image' },
              { name: 'Extract', note: 'external service' },
              { name: 'Parse', note: 'Arabic or Western' },
              { name: 'Compose', note: 'audio segments' },
            ]}
          />
        </DiagramFigure>
      </Section>

      <Section title="Approach">
        <Steps
          items={[
            'Built a right-to-left Arabic interface as the primary layout, not as a translation of a Latin one.',
            'Accepted manual entry for any value from 0 to 1,000,000.',
            'Accepted uploaded or camera-captured images as a second input path.',
            'Parsed Arabic-Indic and Western digit characters from whatever the extraction service returned.',
            'Composed the spoken number from local audio segments rather than from a fixed recording per value.',
          ]}
        />
      </Section>

      <Section title="Findings">
        <Finding
          n={1}
          observed="Composing speech from segments covers the full range to 1,000,000 with a small set of recordings."
          meaning="The rules are the product. Recording individual values would have capped the range at whatever was recorded."
        />
        <Finding
          n={2}
          observed="Digits reach the parser as both Arabic-Indic and Western characters depending on the source."
          meaning="Numeral form is a property of the input, not of the language setting, so normalising it at the boundary is what keeps the rest of the logic simple."
        />
        <Finding
          n={3}
          observed="The prototype has no recorded recognition accuracy for the image path."
          meaning="Until it is measured, the image path is a demonstration that the plumbing works, and nothing more. It is written up that way deliberately."
        />
      </Section>

      <Limits
        items={[
          'No recognition benchmark was found for this project. There is no accuracy figure for the image path because none was measured.',
          'The image-extraction path depends on an external backend endpoint. If that endpoint is unavailable or changes, the feature stops working with no local fallback.',
          'Uploaded images leave the browser. Privacy handling, retention and error behaviour at that endpoint have not been tested.',
          'Supported range is 0 to 1,000,000. Values outside it are out of scope rather than approximated.',
          'This is a prototype in the technical archive. It should not be treated as a reliable OCR or text-to-speech component.',
        ]}
      />

      <Section title="Tech stack">
        <TechStack
          items={[
            'JavaScript',
            'Arabic RTL interface',
            'External OCR endpoint',
            'Numeral normalization',
            'Audio segment composition',
          ]}
        />
      </Section>
    </CaseStudy>
  );
}
