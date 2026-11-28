import Logo from 'components/atom/logo'
import Nav from 'components/atom/nav'
import styles from 'styles/header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Logo />
        <Nav />
      </div>
    </header>
  )
}
