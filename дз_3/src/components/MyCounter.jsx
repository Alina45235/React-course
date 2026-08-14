import styles from "./MyCounter.module.css";

export default function MyCounter({ count = 0 }) {
  return (
    <div className={styles.counter}>
      <span>Оценка карточки: </span>
      <span className={styles.score}>{count}</span>
    </div>
  );
}