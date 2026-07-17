import css from "./Statistics.module.css";

export default function Statistics({ title, stats }) {
  return (
    <section className={css.statistics}>
      {title && <h2>{title}</h2>}

      <ul className={css.list}>
        {stats.map((item) => (
          <li key={item.id} className={css.item}>
            <span>{item.label}</span>
            <span>{item.percentage}%</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
