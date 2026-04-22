import { useContext, useState } from "react";
import { useEffect } from "react";
import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";
import styles from "./Chapters.module.css";
import { LuArrowUpDown, LuPlus } from "react-icons/lu";
import { Context } from "../../main";

function Chapters({ id, canAddChapter }) {
  const { mangaStore, store } = useContext(Context);
  const [flagSort, setFlagSort] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    mangaStore.fetchChapters(id);
  }, [mangaStore, id]);

  if (mangaStore.isLoadingChapters) {
    return <p>Loading...</p>;
  }

  const applySort = () => {
    mangaStore.sortChapters(!flagSort);
    setFlagSort(!flagSort);
  };

  const chapters = mangaStore.chapters;
  const isAuth = store.isAuth;

  return (
    <>
      <div className={styles.header}>
        <button
          className={`${styles.sortBtn} ${!isAuth ? styles.unauthorized : ""}`}
          onClick={() => applySort()}
        >
          <LuArrowUpDown />
          Sort
        </button>
        {canAddChapter && isAuth && (
          <button
            className={styles.addBtn}
            onClick={() => navigate(`/manga/${id}/chapters/create`)}
            title="Add chapter"
          >
            <LuPlus />
            Add
          </button>
        )}
      </div>

      <div className={styles.list}>
        {chapters.map((ch) => (
          <div
            onClick={() => navigate(`/chapters/${ch.Id}`)}
            className={styles.chapter}
            key={`${ch.Volume}-${ch.Number}`}
          >
            <h4 className={styles.chapterTitle}>
              Volume {ch.Volume} Chapter {ch.Number}{" "}
              {ch.Name ? `- ${ch.Name}` : ""}
            </h4>
            <div className={styles.chapterMeta}>
              <p>Translator: {ch.Translator?.Name || "Unknown"}</p>
              <p>Published: {new Date(ch.Published_At).toLocaleDateString()}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

const ObservedChapters = observer(Chapters);
export default ObservedChapters;
