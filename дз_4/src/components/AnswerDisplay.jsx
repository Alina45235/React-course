import styles from "./AnswerDisplay.module.css";

function AnswerDisplay({ answer, isShaking }) {
  return (
    <div className={styles.container}>
      {!answer && !isShaking && <div className={styles.placeholder}>?</div>}
      {isShaking && !answer && <div className={styles.shakingText}>🎱</div>}
      {answer && !isShaking && <div className={styles.answer}>{answer}</div>}
    </div>
  );
}

export default AnswerDisplay;
