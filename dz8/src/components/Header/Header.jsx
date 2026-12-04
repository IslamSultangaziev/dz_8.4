import { useNavigate, useLocation } from 'react-router-dom'
import styles from './Header.module.css'

const MENU = [
  { path: '/', label: 'Главная' },
  { path: '/about', label: 'О нас' },
  { path: '/services', label: 'Услуги' },
  { path: '/contacts', label: 'Контакты' },
]

export const Header = () => {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <header className={styles.header}>
      <div className={styles.logo} onClick={() => navigate('/')}>
        🌐 ИнфоСайт
      </div>

      <nav className={styles.nav}>
        {MENU.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <button
              key={item.path}
              className={isActive ? styles.navBtnActive : styles.navBtn}
              onClick={() => navigate(item.path)}
            >
              {item.label}
            </button>
          )
        })}
      </nav>

      <div className={styles.path}>
        Текущая страница: <b>{location.pathname}</b>
      </div>
    </header>
  )
}