import styles from "./SkeletonCard.module.css";

function SkeletonCard({ key }) {
  return (
    <div className={styles.skeletonCard} key={key}>
      <div className={styles.skeletonImage}></div>
      <div className={styles.skeletonTitle}></div>
      <div className={styles.skeletonType}></div>
    </div>
  );
}

export default SkeletonCard;
