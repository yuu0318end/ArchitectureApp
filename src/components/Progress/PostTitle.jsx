import styles from './PostTitle.module.css';

export default function PostTitle({ children, onClick }) {
  return (
    <div className={styles.postTitleWrapper} onClick={onClick}>
      <span className={styles.postTitleContent}>{children}</span>
    </div>
  )
}
