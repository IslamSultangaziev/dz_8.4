import styles from './AboutPage.module.css'

function AboutPage() {
  return (
    <article className={styles.article}>
      <h1 className={styles.title}>О компании</h1>

      <p className={styles.text}>
        «ИнфоСайт» — молодая команда специалистов, которая помогает
        бизнесу развиваться в digital-среде. Мы занимаемся разработкой
        сайтов, дизайном, маркетингом и консультациями.
      </p>
      <p className={styles.text}>
        Наш подход — простота, прозрачность и результат. Мы не берём
        проекты, в которые не верим, и всегда говорим клиенту как есть.
      </p>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <div className={styles.statNum}>5+</div>
          <div className={styles.statLabel}>лет на рынке</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statNum}>120</div>
          <div className={styles.statLabel}>проектов</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statNum}>40</div>
          <div className={styles.statLabel}>клиентов</div>
        </div>
      </div>
    </article>
  )
}

export default AboutPage