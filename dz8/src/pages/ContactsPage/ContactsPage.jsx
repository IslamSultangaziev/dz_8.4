import styles from './ContactsPage.module.css'

function ContactsPage() {
  const contacts = [
    { id: 1, icon: '📞', label: 'Телефон', value: '+7 (999) 123-45-67' },
    { id: 2, icon: '✉️', label: 'Email', value: 'hello@infosite.ru' },
    { id: 3, icon: '📍', label: 'Адрес', value: 'г. Москва, ул. Примерная, 10' },
    { id: 4, icon: '🕒', label: 'Часы работы', value: 'Пн–Пт, 10:00–19:00' },
  ]

  return (
    <article className={styles.article}>
      <h1 className={styles.title}>Контакты</h1>

      <div className={styles.list}>
        {contacts.map((c) => (
          <div key={c.id} className={styles.item}>
            <span className={styles.icon}>{c.icon}</span>
            <div>
              <div className={styles.label}>{c.label}</div>
              <div className={styles.value}>{c.value}</div>
            </div>
          </div>
        ))}
      </div>
    </article>
  )
}

export default ContactsPage