import CaseStudy, {
  DiagramFigure,
  Figure,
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

export default function DigitRecognition() {
  return (
    <CaseStudy slug="handwritten-digit-recognition">
      <Section title="Executive summary">
        <Summary
          problem="A benchmark score on a clean dataset says very little about what happens when a real person draws a digit with a mouse."
          approach="Trained a convolutional network on MNIST, then built a Gradio drawing interface that puts a hand-drawn digit through the same normalization the training images received."
          result="99.04% accuracy on the MNIST test set, with a drawing interface that makes the model's behaviour on unfamiliar input visible rather than hypothetical."
          limitation="MNIST is centred, size-normalised and clean. A high score on it is not a claim about photographs, other numeral systems, or handwriting from a different distribution."
        />
      </Section>

      <Section title="Business question">
        <Question>
          What does a benchmark score actually promise once someone draws a digit by hand instead of loading one
          from the test set?
        </Question>
      </Section>

      <Section title="Approach">
        <p>
          A convolutional network suits this problem because the useful features are local and position-tolerant:
          a stroke junction means the same thing wherever in the frame it appears. Convolution and pooling encode
          that directly, which is why a comparatively small network reaches a high score here.
        </p>
        <p>
          The more interesting engineering is on the input side. A digit drawn in the browser arrives at a
          different size, a different stroke weight and often inverted polarity compared to a training image.
          Every one of those differences has to be removed before the model sees it, or the model is being asked
          about something it was never trained on.
        </p>
        <DiagramFigure caption="Custom input goes through the same normalization the training data received. Skip any stage and the model is answering a different question.">
          <Flow
            alt="A drawn digit is resized, inverted where needed, normalized to the training range, and then classified."
            stages={[
              { name: 'Draw', note: 'Gradio canvas' },
              { name: 'Resize', note: '28 by 28' },
              { name: 'Invert', note: 'match polarity' },
              { name: 'Normalize', note: 'pixel range' },
              { name: 'Predict', note: 'class + score' },
            ]}
          />
        </DiagramFigure>
        <Figure
          src="/img/dr-interface.webp"
          alt="The Gradio interface with a hand-drawn digit 2 on the canvas and the model's output beside it: 2 at 88 percent, 3 at 11 percent, 7 at 1 percent"
          w={1400}
          h={727}
          caption="A drawn 2, classified correctly at 88%. The 11% on 3 is the more informative number: the model is not certain, and on benchmark input it rarely needs to be."
        />
        <Steps
          items={[
            'Loaded MNIST and normalized the images to the expected 28 by 28 grayscale representation.',
            'Trained a convolutional network with pooling and a dense classification head.',
            'Evaluated on the held-out test split.',
            'Built a Gradio drawing interface that resizes, inverts where needed and normalizes a custom digit before inference.',
            'Compared predictions on drawn digits against predictions on test-set digits, and treated the difference as the real result.',
          ]}
        />
      </Section>

      <Section title="Evaluation">
        <p>
          The model reaches 99.04% accuracy on the MNIST test set. That figure is a holdout result on data the
          model did not train on, and it is also the least surprising thing in the project: MNIST is a solved
          benchmark, and a score in that range is expected rather than notable.
        </p>
        <Pending id="dr-confusion" />
        <Note>
          What the interface adds is a way to see the gap between a benchmark and an input. A digit drawn off
          centre, too thin or too large is not a harder digit; it is a digit from a distribution the model has
          never seen, and it fails differently from a merely ambiguous one.
        </Note>
      </Section>

      <Section title="Findings">
        <Finding
          n={1}
          observed="99.04% test accuracy on MNIST."
          meaning="The model learned the benchmark. That is the floor for this task, not evidence of a system that works in the world."
        />
        <Finding
          n={2}
          observed="Drawn digits classify reliably once resized, polarity-corrected and normalized, and unreliably when any of those steps is skipped."
          meaning="Most of the practical accuracy lives in the input pipeline. The model is the easy part of making this work on real input."
        />
        <Finding
          n={3}
          observed="Failures on drawn input cluster around framing and stroke weight rather than around genuinely ambiguous shapes."
          meaning="The errors are distribution errors, not perception errors, which points at data augmentation rather than a larger network."
        />
      </Section>

      <Limits
        items={[
          'MNIST is clean, centred and size-normalised. Real-world images differ on every one of those axes.',
          'The interface demonstrates inference. It is not a production OCR service and has no error handling, monitoring or throughput characteristics.',
          'Nothing here supports a claim about Arabic-Indic numerals, photographed documents, or handwriting from a population unlike the one MNIST was collected from.',
          'Custom handwriting should be tested separately and its failures documented, rather than assumed to follow the benchmark result.',
        ]}
      />

      <Section title="Tech stack">
        <TechStack items={['Python', 'TensorFlow', 'Keras', 'Convolutional neural network', 'MNIST', 'Gradio', 'Jupyter Notebook']} />
      </Section>
    </CaseStudy>
  );
}
