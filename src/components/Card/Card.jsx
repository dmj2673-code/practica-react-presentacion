import styles from "./Card.module.css";

function Card({ titulo, descripcion }) {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{titulo}</h2>
      <p className={styles.description}>{descripcion}</p>
      <button className={styles.button}>Ver más</button>
    </div>
  );
}

export default Card;