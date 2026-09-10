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
import { InvertedIndex } from './Diagrams';

export default function BooleanSearch() {
  return (
    <CaseStudy slug="boolean-search-engine">
      <Section title="Executive summary">
        <Summary
          problem="Answering a keyword query by scanning a corpus of 209,527 news articles costs the same amount of work every single time it is asked."
          approach="Normalize and tokenize each document once, build a term-to-document inverted index, and reduce AND and OR queries to intersection and union over sorted posting lists."
          result="An index of roughly 120,000 unique terms, built in about 25 seconds, after which observed test queries returned in under 100 microseconds."
          limitation="This is Boolean membership retrieval. It answers which documents contain the terms, not which of them are the most relevant."
        />
      </Section>

      <Section title="Business question">
        <Question>
          How can a large document collection be structured once so repeated Boolean searches stay fast and
          predictable?
        </Question>
        <p>
          The word doing the work in that question is "once". A linear scan is not slow because scanning is
          slow; it is slow because the cost is paid again on every query, and it grows with the corpus rather
          than with the question. Moving that cost to build time is the entire design.
        </p>
      </Section>

      <Section title="How the index works">
        <p>
          Instead of a map from documents to the words they contain, an inverted index stores the reverse: for
          each term, the sorted list of document identifiers that contain it. A query then never touches a
          document. It touches two short lists of integers.
        </p>
        <DiagramFigure
          caption="An AND query is the intersection of two posting lists and an OR query is their union, so both reduce to a single pass over sorted integers."
        >
          <InvertedIndex />
        </DiagramFigure>
        <p>
          Because the posting lists are sorted, the intersection is a merge: walk both lists together and keep
          the identifiers that appear in each. The work is proportional to the length of the lists involved, not
          to the size of the corpus, which is why a two-term query over 209,527 documents can finish in
          microseconds.
        </p>
      </Section>

      <Section title="Approach">
        <Steps
          items={[
            'Normalized every document to lowercase so casing could not split one term into two.',
            'Tokenized the text and filtered non-alphanumeric content.',
            'Built the term-to-document inverted index in a single pass over the corpus.',
            'Implemented AND queries as posting-list intersection.',
            'Implemented OR queries as posting-list union.',
            'Measured index construction and query execution separately, because they are different costs paid at different times.',
          ]}
        />
      </Section>

      <Section title="Evaluation">
        <p>
          The corpus holds 209,527 articles and produces an index of roughly 120,000 unique terms. Construction
          took about 25 seconds in the documented environment. After that, the observed test queries returned in
          under 100 microseconds.
        </p>
        <p>
          Those two figures belong to different phases and should never be added together or traded off against
          each other. The 25 seconds is paid once, offline. The microseconds are paid per query, and they are
          what a user experiences.
        </p>
        <Pending id="bs-timings" />
        <Note>
          The timings above are measurements from this project's own runs, on the hardware and runtime recorded
          in the report. They describe what was observed here, not a guarantee about any other machine, corpus
          or query mix.
        </Note>
      </Section>

      <Section title="Findings">
        <Finding
          n={1}
          observed="Query time is governed by the length of the posting lists involved, not by the number of documents indexed."
          meaning="Adding documents that do not contain the queried terms costs a query nothing. That is the property that makes the structure worth building."
        />
        <Finding
          n={2}
          observed="209,527 documents reduce to roughly 120,000 unique terms."
          meaning="Vocabulary grows far more slowly than the corpus. The index stays a fraction of the collection's size, which is what keeps it resident and fast."
        />
        <Finding
          n={3}
          observed="Normalizing case before indexing changed the term count materially."
          meaning="Most of the retrieval quality in a system this simple is decided in preprocessing, before any query logic exists."
        />
      </Section>

      <Limits
        items={[
          'This supports Boolean retrieval, not ranked relevance. Every matching document is returned as equally good, because membership is all the index records.',
          'Phrase search, fuzzy matching, stemming and semantic retrieval are not implemented and are not claimed.',
          'The index is built and held in a single process. Distributed indexing, incremental updates and deletion are outside what was built and tested.',
          'Performance depends on corpus size, hardware, runtime and the composition of the query. A query on two very common terms does substantially more work than one on two rare terms.',
        ]}
      />

      <Section title="Tech stack">
        <TechStack
          items={['Python', 'Inverted index', 'Set intersection and union', 'Text normalization', 'Tokenization']}
        />
      </Section>

      <Section title="Takeaway">
        <p>
          This was an academic information-retrieval project, and its lesson generalises well past retrieval:
          the interesting question is usually not how to make an operation faster, but whether the work can be
          done once instead of every time. Almost everything else here follows from that single decision.
        </p>
      </Section>
    </CaseStudy>
  );
}
