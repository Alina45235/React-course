import styles from "./Picture.module.css";

export default function Picture({
  url = "/images/stop.png",
  url_avif = "/images/stop.avif",
  url_webp = "/images/stop.webp",
  alt_picture = "picture",
}) {
  return (
    <div className={styles.pictureContainer}>
      <picture>
        <source srcSet={url_avif} type="image/avif" />
        <source srcSet={url_webp} type="image/webp" />
        <img src={url} alt={alt_picture} className={styles.image} />
      </picture>
    </div>
  );
}