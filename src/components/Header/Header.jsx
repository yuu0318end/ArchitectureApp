import styles from "./Header.module.css";

export default function Header({ title }) {
  return (
    <header className={styles.Header}>
      {title}
    </header>
  )
}
