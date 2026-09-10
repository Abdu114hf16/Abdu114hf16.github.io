import CaseStudy, {
  Bq,
  Figure,
  Finding,
  Limits,
  Note,
  Question,
  Section,
  Summary,
  TechStack,
} from './CaseStudy';

export default function FlightDelays() {
  return (
    <CaseStudy
      slug="commercial-flights-delays"
      headline="Why Are New York Flights Always Late?"
      hero={{ src: '/img/hero-cfd.webp', alt: 'Commercial flight delays dashboard', w: 1000, h: 554 }}
    >
      <Section title="Executive summary">
        <Summary
          problem="New York departures were running consistently late through 2021 and passenger scores were falling with them, but nobody could say which delays were a pattern and which were noise."
          approach="Modelled a full year of departures into a star schema, then answered each operational question with the method it needed: influence analysis, regression, clustering, and time-series forecasting with anomaly detection."
          result="Delay is the dominant driver of satisfaction, summer delays must stay under 7.5 minutes to clear a passing score, and departures after 14:00 carry the highest delay risk."
          limitation="One year, one region, one dataset. The relationships are associations in that data, and the forecast is a continuation of its pattern rather than a prediction of events."
        />
        <Note>
          An independent project worked from a scenario brief. The brief supplies a hypothetical aviation
          authority as the stakeholder the analysis is addressed to. That authority is part of the exercise: no
          organisation commissioned this work, and nothing here was delivered to a client.
        </Note>
      </Section>

      <Section title="Business question">
        <Question>
          Which delays are predictable enough to plan around, and where does a dashboard stop being able to tell
          an operations team what to do?
        </Question>
        <p>
          Three decisions hang off that. What operational target should the team actually chase? Where should
          supervision be located? And which flights, out of a schedule, are the low-risk ones worth
          recommending? Each needs a different method, and one of them turns out not to be answerable from this
          data at all.
        </p>
      </Section>

      <Section title="Data and model">
        <p>
          The source is a full year of commercial departures from New York airports in 2021, joined to reference
          data describing the airports and the airlines. Those tables were modelled into a star schema before any analysis ran, with
          derived columns added where the raw encoding was unreadable, such as turning a numeric flight status
          into plain on-time and delayed labels.
        </p>
        <p>
          The model is the reason the later pages can be trusted. Every figure below is computed over the same
          relationships, so a number on the forecasting page and a number on the satisfaction page are counting
          the same flights.
        </p>
      </Section>

      <Section title="What the data showed">
        <Bq n={1} q="How did departures perform across the year?">
          <p>
            Flights took off an average of <strong>20.78 minutes late</strong>, and passengers rated the
            experience <strong>5.62 out of 10</strong>. Delayed flights outnumbered on-time flights in every
            month, and the gap widened through the winter.
          </p>
          <Figure
            src="/img/cfd-exploration.webp"
            alt="Dashboard page showing headline delay and satisfaction figures with a monthly trend"
            w={1400}
            h={810}
            caption="The monthly split is the part to read: this is a persistent condition across the year, not a bad season."
          />
        </Bq>
        <Bq n={2} q="What drives passenger satisfaction the most?">
          <p>
            Whether a flight is delayed is the single largest factor, dropping the satisfaction score by about{' '}
            <strong>1.14 points</strong> on its own. Among the numerical factors, the length of the take-off
            delay is the strongest. Satisfaction, in this dataset, is a delay problem.
          </p>
          <Figure
            src="/img/cfd-key-influencers.webp"
            alt="Influence analysis ranking the factors associated with passenger satisfaction"
            w={1400}
            h={810}
            caption="Influence, not cause. These factors move with satisfaction in this data; the analysis does not establish that changing one would change the other."
          />
        </Bq>
        <Bq n={3} q="How short must delays be to keep passengers satisfied?">
          <p>
            Restricted to the summer season, a regression of take-off delay against satisfaction puts the
            threshold <strong>under 7.5 minutes</strong> for a score above 6.1. Seven minutes yields 6.12; eight
            minutes drops to 6.08. That converts a vague goal into an operational target.
          </p>
          <Figure
            src="/img/cfd-regression.webp"
            alt="Regression line of take-off delay against satisfaction score for the summer season"
            w={1400}
            h={810}
            caption="The threshold is a reading off this line for one season. It is not a constant, and it should be re-derived per season rather than adopted year-round."
          />
        </Bq>
        <Bq n={4} q="Where should supervision be located?">
          <p>
            Four offices, each supervising at most five airports. Clustering the airports by location and again
            by passenger volume showed the <strong>location-based grouping</strong> is the workable one: it
            respects the five-airport limit and keeps each office close enough for weekly on-site visits.
          </p>
          <Figure
            src="/img/cfd-offices.webp"
            alt="Airport clusters produced for the office-placement question"
            w={1400}
            h={810}
            caption="Two clusterings of the same airports. The volume-based one produces groups that no supervisor could physically cover in a week."
          />
        </Bq>
        <Bq n={5} q="What is the delay pattern, and what comes next?">
          <p>
            The daily delay series is volatile with a repeating weekly cycle on a slight downward trend. A
            one-month forecast expects that rhythm to continue, with a spike in early January before settling
            back, staying inside the historical confidence interval. Anomaly detection flags the individual
            dates that fall outside it.
          </p>
          <Figure
            src="/img/cfd-forecasting.webp"
            alt="Delay time series with a one-month forecast, confidence interval and flagged anomalies"
            w={1400}
            h={810}
            caption="The band matters more than the line. A forecast this wide says the weekly cycle will continue, not what any specific day will look like."
          />
        </Bq>
        <Bq n={6} q="Which flights carry the lowest delay risk?">
          <p>
            Departure time dominates: flights leaving after <strong>14:00</strong> carry the highest risk. The
            lowest-risk options in the schedule share a predicted delay probability of <strong>37%</strong>, and
            all of them are midnight departures.
          </p>
          <Figure
            src="/img/cfd-prediction.webp"
            alt="Delay-probability model output with the lowest-risk flights listed"
            w={1400}
            h={810}
            caption="A 37% floor is the honest headline here. The best available option still fails more than a third of the time."
          />
        </Bq>
      </Section>

      <Section title="Findings">
        <Finding
          n={1}
          observed="Delayed flights outnumbered on-time flights in every month of the year."
          meaning="This is a structural condition, not a seasonal one. Any intervention aimed at a peak period would be addressing the smaller part of the problem."
        />
        <Finding
          n={2}
          observed="A delay costs about 1.14 satisfaction points, and delay length is the strongest numerical influence on the score."
          meaning="Satisfaction work and punctuality work are the same programme in this dataset. Treating them as separate initiatives would double-count the same lever."
        />
        <Finding
          n={3}
          observed="The lowest predicted delay probability available in the schedule was 37%."
          meaning="The recommendation is relative, not safe. Presenting these as low-risk flights without that number attached would overstate what the model found."
        />
        <Finding
          n={4}
          observed="Departures after 14:00 carry materially higher delay risk than earlier ones."
          meaning="Delay accumulates through the operating day. That points at schedule design and turnaround buffers rather than at any single late flight."
        />
      </Section>

      <Section title="What the evidence supports">
        <p>
          Within the terms of the brief, it supports a punctuality target for the summer season, a
          location-based office placement, and a preference for earlier departures when a schedule allows a
          choice. It does not support a claim that
          reducing delays will cause satisfaction to rise by a specific amount, and it does not support treating
          the one-month forecast as a plan for any particular day.
        </p>
      </Section>

      <Limits
        items={[
          'One year, 2021, from one region, the New York airports. Nothing here transfers to another period or another network without being refit, and 2021 was not an ordinary year for air travel.',
          'The influence and regression results are associations. The analysis identifies what moves together, not what causes what.',
          'Weather, air-traffic constraints, aircraft rotation and schedule changes are not in the dataset, and they are among the largest real drivers of delay.',
          'The forecast projects the existing weekly pattern forward. It does not anticipate events, disruptions or schedule changes, and its confidence interval is wide.',
          'The satisfaction threshold was derived for one season. Applying it year-round would be reading more from the regression than it says.',
          'Route coverage is limited to what the dataset contains, so an airline or airport absent from the data is absent from every conclusion.',
        ]}
      />

      <Section title="Tech stack">
        <TechStack
          items={[
            'Power BI',
            'DAX',
            'Star-schema modeling',
            'Key Influencers',
            'Linear regression',
            'Clustering',
            'Time-series forecasting',
            'Anomaly detection',
          ]}
        />
      </Section>

      <Section title="Takeaway">
        <p>
          This was my deep dive into business intelligence, and the lesson that survived it is that a clean data
          model is the whole foundation: the analysis is only as trustworthy as the relationships behind it.
          Everything after that is choosing the right method per question, and ending every page on a
          recommendation somebody could actually act on rather than on a chart.
        </p>
      </Section>
    </CaseStudy>
  );
}
