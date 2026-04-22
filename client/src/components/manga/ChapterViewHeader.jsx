import { observer } from "mobx-react-lite";
import { Context } from "../../main";
import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./ChapterViewHeader.module.css";

const ChapterViewHeader = observer(function ChapterViewHeader({
  chapterId,
  chapters,
}) {
  const { chapterStore, mangaStore } = useContext(Context);
  const currentChapter = mangaStore.chapters.find(
    (ch) => String(ch.Id) === chapterId,
  );
  const navigate = useNavigate();

  useEffect(() => {
    if (!mangaStore.selectedManga) {
      const mangaId = localStorage.getItem("mangaId");
      mangaStore.fetchMangaDetails(mangaId);
    }
  }, [mangaStore]);

  const showChapters = () => {
    chapterStore.setIsShowChapters(!chapterStore.isShowChapters);
  };

  const nextChapter = () => {
    const currentChapterIndex = chapters.findIndex(
      (ch) => String(ch.Id) === chapterId,
    );
    const isLastChapter =
      String(chapters[chapters.length - 1].Id) === chapterId;

    if (isLastChapter) {
      navigate(`/manga/${mangaStore.selectedManga.Id}`);
    } else {
      const nextChapter = chapters[currentChapterIndex + 1];
      navigate(`/chapters/${nextChapter.Id}`);
    }
  };

  const prevChapter = () => {
    const currentChapterIndex = chapters.findIndex(
      (ch) => String(ch.Id) === chapterId,
    );
    const isFirstChapter = String(chapters[0].Id) === chapterId;

    if (!isFirstChapter) {
      const prevChapter = chapters[currentChapterIndex - 1];
      navigate(`/chapters/${prevChapter.Id}`);
    }
  };

  if (!currentChapter || !mangaStore.selectedManga) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <header className={styles.header}>
        <h3
          className={styles.mangaTitle}
          onClick={() => navigate(`/manga/${mangaStore.selectedManga.Id}`)}
        >
          {mangaStore.selectedManga.Name}
        </h3>
        <div className={styles.centerGroup}>
          <button className={styles.navBtn} onClick={prevChapter}>
            &larr;
          </button>
          <h3 className={styles.chapterTitle} onClick={showChapters}>
            Volume {currentChapter.Volume} Chapter {currentChapter.Number}
          </h3>
          <button className={styles.navBtn} onClick={nextChapter}>
            &rarr;
          </button>
        </div>
      </header>
    </>
  );
});

export default ChapterViewHeader;
