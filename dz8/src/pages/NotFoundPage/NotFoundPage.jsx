import styles from './NotFoundPage.module.css'

function NotFoundPage() {
  return (
    <div className={styles.wrap}>
      <div className={styles.code}>404</div>
      <p className={styles.text}>Страница не найдена</p>
    </div>
  )
}

export default NotFoundPage