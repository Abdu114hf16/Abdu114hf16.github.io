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

export default function MedicalCost() {
  return (
    <CaseStudy
      slug="medical-cost-prediction"
      headline="What Makes Medical Insurance Expensive?"
      hero={{
        src: '/img/hero-mic.webp',
        alt: 'Medical insurance cost prediction project banner',
        w: 900,
        h: 514,
      }}
    >
      <Section title="Executive summary">
        <Summary
          problem="A premium has to cover the cost a customer is likely to incur and still be explainable to that customer, and to the regulator who reviews it."
          approach="Followed CRISP-DM end to end, and modelled the interaction between smoking status and BMI explicitly rather than treating the two as independent effects."
          result="Holdout R-squared rose from 0.81 to 0.91 and holdout RMSE fell from roughly $5,956 to $4,085 once the interaction was represented."
          limitation="1,338 records from a public dataset, used for education. Nothing here is fit to price a policy or decline anyone cover."
        />
        <Note>
          This is an educational project on a public dataset. It must not be used to price insurance, assess an
          individual, or support a decision to grant or deny coverage.
        </Note>
      </Section>

      <Section title="Business question">
        <Question>
          Can annual cost be predicted accurately enough to support pricing, and can any single prediction be
          explained line by line to the person paying it?
        </Question>
        <p>
          Those are two requirements, not one, and they pull in different directions. A model can be made more
          accurate by becoming less legible. The interesting question is how far accuracy can go while the
          reasoning stays readable, because a price nobody can justify is not usable regardless of its error.
        </p>
      </Section>

      <Section title="Data and quality">
        <p>
          The dataset holds 1,338 customer records covering age, sex, BMI, number of children, smoking status
          and region. It is small, it is public, and it is a teaching dataset rather than an insurer's book, so
          every number below describes this dataset and not the insurance market.
        </p>
        <p>
          The split matters for reading the results. Every figure quoted here is a holdout result, measured on
          records the model never trained on. Where a training-set figure appears in the notebook it is labelled
          as such there, and it is not what is reported on this page.
        </p>
      </Section>

      <Section title="Approach">
        <p>
          The work followed CRISP-DM, so each step fed the next. It started from the business requirement, which
          set the constraint that the model had to remain explainable, and that constraint chose the model
          family before any code was written.
        </p>
        <p>
          Exploring the data surfaced the pattern the project turns on: smoking and a high BMI together push
          cost far higher than either does alone. Representing that as an explicit interaction term, rather than
          hoping a linear model would find it, is the single change that moved the result. Feature-attribution
          analysis was then layered on top so a prediction could be decomposed into the contribution of each
          attribute.
        </p>
      </Section>

      <Section title="Evaluation">
        <p>
          The baseline, an additive model without the interaction, explained about 81% of the variation in
          annual cost on the holdout set. Adding the interaction term lifted that to about 91%, and cut the
          typical error from roughly $5,956 to $4,085 per customer.
        </p>
        <p>
          A random-forest model on the same data reached about 88% on the same holdout split. That is the result
          worth pausing on: the transparent model scored higher than the opaque one, so the usual trade between
          accuracy and explainability never had to be made here.
        </p>
      </Section>

      <Section title="Reading the model">
        <Bq n={1} q="What drives medical cost the most?">
          <p>
            Smoking, but rarely on its own. The combination of smoking and a high BMI outweighs every other
            factor, followed by age. The chart below ranks how much each factor moves a prediction, in dollars.
          </p>
          <Figure
            src="/img/mcp-shap.webp"
            alt="Feature attribution ranking for predicted medical cost, with the smoking and BMI interaction at the top"
            w={880}
            h={550}
            caption="Each bar is a factor's average contribution to a predicted cost, in dollars. The interaction sits above every individual attribute."
          />
        </Bq>
        <Bq n={2} q="How does cost change with age, and does smoking shift it?">
          <p>
            Cost rises steadily with age for everyone, yet smokers sit on a far higher band at every age. A
            young smoker can be charged more than an older non-smoker.
          </p>
          <Figure
            src="/img/mcp-age.webp"
            alt="Annual charges plotted against age, split into smoker and non-smoker groups"
            w={880}
            h={550}
            caption="Two separated bands rather than one cloud: age moves cost within each group, smoking decides which group you are in."
          />
        </Bq>
        <Bq n={3} q="Does BMI affect everyone equally?">
          <p>
            No, and this was the most valuable finding. For non-smokers, BMI barely moves the bill. For smokers,
            a higher BMI raises it sharply. Capturing that interaction is what lifted the holdout result from
            0.81 to 0.91.
          </p>
          <Figure
            src="/img/mcp-interaction.webp"
            alt="Annual charges plotted against BMI, split into smoker and non-smoker groups"
            w={880}
            h={550}
            caption="The two slopes are the interaction. A model with one slope for everybody cannot represent what this chart shows."
          />
        </Bq>
        <Bq n={4} q="Can a single customer's price be explained?">
          <p>
            Yes. Feature attribution decomposes any individual estimate into the dollar contribution of each
            attribute, so a specific price can be defended item by item to a customer or a reviewer.
          </p>
        </Bq>
      </Section>

      <Section title="Findings">
        <Finding
          n={1}
          observed="Adding the smoking and BMI interaction moved holdout R-squared from 0.81 to 0.91 and cut RMSE by roughly $1,871."
          meaning="The gain came from representing the data's structure correctly, not from a more powerful model. Feature work outperformed model choice here."
        />
        <Finding
          n={2}
          observed="The linear model with the interaction outscored a random forest on the same holdout split, 0.91 against 0.88."
          meaning="The trade between accuracy and explainability was not real for this problem. Where that happens, taking the readable model is free."
        />
        <Finding
          n={3}
          observed="BMI has a much steeper relationship with cost among smokers than among non-smokers."
          meaning="These are associations in a pricing dataset. They describe how this book of business is charged, not a medical mechanism, and should not be read as a causal claim about health."
        />
      </Section>

      <Limits
        items={[
          'The dataset holds 1,338 records with six attributes. It is far smaller and far simpler than a real insurance book, and results will not transfer to one unchanged.',
          'Every relationship here is an association within a pricing dataset. None of it establishes a medical cause, and it should not be described as one.',
          'The data carries no information about health history, occupation, geography beyond a coarse region, or claims behaviour, all of which a real pricing model would need.',
          'Educational use only. This model must not be used to set a premium, assess an individual, or support a decision to grant or deny coverage.',
          'All reported figures are holdout results. Training-set performance is higher and is not what is quoted here.',
        ]}
      />

      <Section title="Tech stack">
        <TechStack
          items={[
            'Python',
            'pandas',
            'scikit-learn',
            'Linear regression',
            'Ridge and Lasso',
            'Feature interaction',
            'Feature attribution',
            'CRISP-DM',
          ]}
        />
      </Section>

      <Section title="Takeaway">
        <p>
          This project pushed me into techniques that were new to me, CRISP-DM and Shapley-value attribution
          among them, and writing it up for both technical and non-technical readers was its own lesson. The
          part I kept: a simple model is sometimes better than a complex one on both counts at once, and the way
          to find out is to build the simple one properly first.
        </p>
      </Section>
    </CaseStudy>
  );
}
