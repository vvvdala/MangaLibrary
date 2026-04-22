import styles from "./MangaInfo.module.css";

function MangaInfo({ manga }) {
  return (
    <>
      <div className={styles.description}>
        <p>{manga.Description}</p>
      </div>

      <h3 className={styles.sectionTitle}>Tags</h3>
      <div className={styles.tags}>
        {manga.tags.map((tag) => (
          <div className={styles.tag} key={tag.Id}>
            <p>{tag.Name}</p>
          </div>
        ))}
      </div>

      <h3 className={styles.sectionTitle}>Genres</h3>
      <div className={styles.genres}>
        {manga.genres.map((genre) => (
          <div className={styles.genre} key={genre.Id}>
            <p>{genre.Name}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default MangaInfo;
