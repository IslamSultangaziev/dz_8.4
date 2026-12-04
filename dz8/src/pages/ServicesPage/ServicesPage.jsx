import styles from './ServicesPage.module.css'

function ServicesPage() {
  const services = [
    {
      id: 1,
      title: 'Разработка сайтов',
      description: 'Лендинги, корпоративные сайты и интернет-магазины под ключ',
      price: 'от 50 000 ₽',
    },
    {
      id: 2,
      title: 'UI/UX дизайн',
      description: 'Проектирование интерфейсов, прототипы, дизайн-системы',
      price: 'от 30 000 ₽',
    },
    {
      id: 3,
      title: 'SEO-продвижение',
      description: 'Выводим сайты в топ поисковых систем, работаем с семантикой',
      price: 'от 25 000 ₽/мес',
    },
    {
      id: 4,
      title: 'Контент-маркетинг',
      description: 'Тексты, статьи, публикации в соцсетях, работа с блогерами',
      price: 'от 20 000 ₽/мес',
    },
    {
      id: 5,
      title: 'Техническая поддержка',
      description: 'Обновления, исправление ошибок, консультации по работе сайта',
      price: 'от 10 000 ₽/мес',
    },
    {
      id: 6,
      title: 'Консалтинг',
      description: 'Аудит digital-стратегии, помощь в выборе подрядчиков',
      price: 'от 5 000 ₽/час',
    },
  ]

  return (
    <div>
      <h1 className={styles.title}>Наши услуги</h1>
      <p className={styles.subtitle}>
        Мы предлагаем полный спектр digital-услуг для вашего бизнеса
      </p>

    
      <div className={styles.grid}>
        {services.map((service) => (
          <div key={service.id} className={styles.card}>
            <h3 className={styles.cardTitle}>{service.title}</h3>
            <p className={styles.cardDesc}>{service.description}</p>
            <div className={styles.cardPrice}>{service.price}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ServicesPage