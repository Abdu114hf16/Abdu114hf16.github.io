import { Blocks, ChartColumn, Cloud, Code2, Container, Database, Layers3, Radio, Workflow, Zap } from 'lucide-react';
import s from './ToolStrip.module.css';

const TOOLS = [
  { name: 'Python', Icon: Code2 },
  { name: 'SQL', Icon: Database },
  { name: 'PostgreSQL', Icon: Database },
  { name: 'Airflow', Icon: Workflow },
  { name: 'Kafka', Icon: Radio },
  { name: 'Spark', Icon: Zap },
  { name: 'Docker', Icon: Container },
  { name: 'Databricks', Icon: Layers3 },
  { name: 'AWS', Icon: Cloud },
  { name: 'Terraform', Icon: Blocks },
  { name: 'Power BI', Icon: ChartColumn },
];

export default function ToolStrip() {
  return (
    <div className={s.strip}>
      <div className={s.viewport}>
        <div className={s.track}>
          {[0, 1].map((copy) => (
            <ul key={copy} className={s.tools} aria-label={copy === 0 ? 'Tools and technologies' : undefined} aria-hidden={copy === 1 ? true : undefined}>
              {TOOLS.map(({ name, Icon }) => (
                <li key={name}><Icon size={17} aria-hidden="true" /><span>{name}</span></li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
