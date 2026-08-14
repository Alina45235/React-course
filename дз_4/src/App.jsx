import styles from "./App.module.css";
import MagicBall from "./components/MagicBall";

function App() {
  return (
    <div className={styles.app}>
      <h1 className={styles.title}>🎱 Magic 8 Ball 🎱</h1>
      <MagicBall />
      <p className={styles.instruction}>Нажмите на шар или кнопку "Спросить"</p>
    </div>
  );
}

export default App;
