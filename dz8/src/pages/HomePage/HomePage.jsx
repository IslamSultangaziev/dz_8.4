import styles from './HomePage.module.css'

function HomePage() {
  return (
    <div className={styles.hero}>
      <h1 className={styles.title}>Добро пожаловать!</h1>
      <p className={styles.text}>
        Мы рады приветствовать вас на нашем информационном сайте.
        Здесь вы найдёте всё необходимое: рассказ о компании, список услуг,
        контактные данные и многое другое. Используйте меню сверху,
        чтобы перейти в нужный раздел.
      </p>
    </div>
  )
}

export default HomePage