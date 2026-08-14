import { useState } from "react";
import MyBtn from "./MyBtn";
import MyCounter from "./MyCounter";
import Picture from "./Picture";
import styles from "./Card.module.css";

export default function Card({ imageData }) {
  const [count, setCount] = useState(0);

  const countUp1 = () => setCount((prev) => prev + 1);
  const countDown1 = () => setCount((prev) => prev - 1);
  const countUp10 = () => setCount((prev) => prev + 10);
  const countDown10 = () => setCount((prev) => prev - 10);
  
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <Picture 
          url={imageData.png}
          url_avif={imageData.avif}
          url_webp={imageData.webp}
          alt_picture={imageData.alt}
        />
      </div>
      <MyCounter count={count}/>
      <div className={styles.buttonsContainer}>
        <MyBtn text=" + 1" myClick={countUp1} />
        <MyBtn text=" - 1" myClick={countDown1} />
        <MyBtn text=" + 10" myClick={countUp10} />
        <MyBtn text=" - 10" myClick={countDown10} />
      </div>
    </div>
  );
}