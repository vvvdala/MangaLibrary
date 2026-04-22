import { observer } from "mobx-react-lite";
import { Context } from "../../main";
import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ChapterViewHeader from "../../components/manga/ChapterViewHeader";
import ObservedComments from "../../components/comments/CommentsList";
import styles from "./ChapterView.module.css";
import Spinner from "../../components/ui/Spinner";

const ChapterView = observer(function ChapterView() {
  const { id } = useParams();
  const { chapterStore, mangaStore } = useContext(Context);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showHeader, setShowHeader] = useState(false);
  const navigate = useNavigate();
  const chaptersRef = useRef(null);

  useEffect(() => {
    chapterStore.getChapterPages(id);
    setCurrentIndex(0);
  }, [id]);

  useEffect(() => {
    if (!mangaStore.chapters.length) {
      const mangaId = localStorage.getItem("mangaId");
      mangaStore.fetchChapters(mangaId);
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [currentIndex]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (chaptersRef.current && !chaptersRef.current.contains(event.target)) {
        chapterStore.setIsShowChapters(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const pages = chapterStore.chapterPages;
  const chapters = mangaStore.chapters;

  const nextPage = () => {
    const isLastChapter = String(chapters[chapters.length - 1].Id) === id;
    const isLastPage = currentIndex === pages.length - 1;
    const currentChapterIndex = chapters.findIndex(
      (ch) => String(ch.Id) === id,
    );

    if (isLastChapter && isLastPage) {
      navigate(`/manga/${mangaStore.selectedManga.Id}`);
    } else if (isLastPage) {
      const nextChapter = chapters[currentChapterIndex + 1];
      navigate(`/chapters/${nextChapter.Id}`);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const prevPage = () => {
    const isFirstChapter = String(chapters[0].Id) === id;
    const currentChapterIndex = chapters.findIndex(
      (ch) => String(ch.Id) === id,
    );

    if (!isFirstChapter && currentIndex === 0) {
      const prevChapter = chapters[currentChapterIndex - 1];
      navigate(`/chapters/${prevChapter.Id}`);
    } else if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  if (chapterStore.isLoading || pages.length === 0) {
    return <Spinner />;
  }

  return (
    <>
      <div
        className={styles.headerTrigger}
        onMouseEnter={() => setShowHeader(true)}
        onMouseLeave={() => setShowHeader(false)}
      >
        <div
          className={`${styles.headerWrapper} ${showHeader ? styles.headerVisible : ""}`}
        >
          <ChapterViewHeader chapterId={id} chapters={chapters} />
        </div>
      </div>
      <div className={styles.reader}>
        <div className={styles.pageWrapper}>
          <img
            className={styles.page}
            src={pages[currentIndex].Image_URL}
            alt={`Page ${currentIndex + 1}`}
          />
          <div
            onClick={prevPage}
            className={`${styles.clickZone} ${styles.clickZonePrev}`}
          />

          <div
            onClick={nextPage}
            className={`${styles.clickZone} ${styles.clickZoneNext}`}
          />
        </div>

        {chapterStore.isShowChapters && (
          <div className={styles.chaptersList} ref={chaptersRef}>
            {chapters.map((ch) => (
              <div
                onClick={() => navigate(`/chapters/${ch.Id}`)}
                className={`${styles.chapterItem} ${String(ch.Id) === id ? styles.active : ""}`}
                key={`${ch.Volume}-${ch.Number}`}
              >
                Volume {ch.Volume} Chapter {ch.Number}{" "}
                {ch.Name ? `- ${ch.Name}` : ""}
              </div>
            ))}
          </div>
        )}

        <div className={styles.commentsSection}>
          <ObservedComments
            key={pages[currentIndex]?.Id}
            mangaPageId={pages[currentIndex]?.Id}
          />
        </div>
      </div>
    </>
  );
});

export default ChapterView;
