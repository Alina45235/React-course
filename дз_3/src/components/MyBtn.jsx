import styles from "./MyBtn.module.css";

export default function MyBtn({ text = "Click me", myClick }) {
  return (
    <button
      className={styles.button}
      onClick={() => {
        myClick();
      }}
    >
      {text}
    </button>
  );
}