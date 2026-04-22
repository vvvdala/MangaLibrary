import { observer } from "mobx-react-lite";
import { Context } from "../../main";
import { useContext, useEffect, useState } from "react";
import SingleSelect from "../../components/ui/SingleSelect";
import toast from "react-hot-toast";
import styles from "./CreateChapter.module.css";
import Layout from "../../components/layout/Layout";
import { useParams } from "react-router-dom";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  rectSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Spinner from "../../components/ui/Spinner";

function SortablePage({ item, index }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
      }}
      className={styles.pageCard}
      {...attributes}
      {...listeners}
    >
      <span className={styles.pageIndex}>{index + 1}</span>
      <img
        draggable="false"
        className={styles.pageThumb}
        src={item.url}
        alt={`page-${index}`}
      />
    </div>
  );
}

function CreateChapter() {
  const { mangaStore, chapterStore } = useContext(Context);
  const [chapter, setChapter] = useState({
    teamId: null,
    volume: "",
    number: "",
  });
  const [pagesState, setPagesState] = useState([]);
  const { mangaId } = useParams();
  const sensors = useSensors(useSensor(PointerSensor));

  useEffect(() => {
    mangaStore.fetchMangaDetails(mangaId);
  }, [mangaId]);

  useEffect(() => {
    return () => pagesState.forEach((p) => URL.revokeObjectURL(p.url));
  }, [pagesState]);

  const handleChange = (e) => {
    setChapter((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFilesChange = (e) => {
    const newPages = Array.from(e.target.files).map((file) => ({
      id: `${file.name}-${Date.now()}-${Math.random()}`,
      file,
      url: URL.createObjectURL(file),
    }));
    setPagesState((prev) => [...prev, ...newPages]);
  };

  const handleDragEnd = ({ active, over }) => {
    if (active.id !== over?.id) {
      const oldIndex = pagesState.findIndex((p) => p.id === active.id);
      const newIndex = pagesState.findIndex((p) => p.id === over.id);
      setPagesState(arrayMove(pagesState, oldIndex, newIndex));
    }
  };

  const handleAddChapter = async () => {
    if (
      !chapter.teamId ||
      !chapter.volume ||
      !chapter.number ||
      pagesState.length === 0
    ) {
      toast.error("Fill all fields and add at least one page.");
      return;
    }
    try {
      const formData = new FormData();
      formData.append("teamId", chapter.teamId);
      formData.append("volume", Number(chapter.volume));
      formData.append("number", Number(chapter.number));
      formData.append("mangaId", mangaStore.selectedManga.Id);
      pagesState.forEach((p) => formData.append("pages", p.file));
      await chapterStore.addChapter(formData);
      toast.success("Chapter was created.");
      setChapter({ teamId: null, volume: "", number: "" });
      pagesState.forEach((p) => URL.revokeObjectURL(p.url));
      setPagesState([]);
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while creating the chapter.");
    }
  };

  if (!mangaStore.selectedManga) return <Spinner />;;

  return (
    <Layout>
      <div className={styles.page}>
        <h1 className={styles.title}>Create Chapter</h1>

        <div className={styles.createChapterHeader}>
          <div className={styles.fields}>
            <input
              className={`${styles.input} ${styles.volume}`}
              type="number"
              name="volume"
              placeholder="Volume"
              value={chapter.volume}
              onChange={handleChange}
            />
            <input
              className={`${styles.input} ${styles.number}`}
              type="number"
              name="number"
              placeholder="Number"
              value={chapter.number}
              onChange={handleChange}
            />
          </div>
          <div className={styles.selectTeam}>
            <SingleSelect
              values={mangaStore.selectedManga.translatorTeams}
              selectedValue={chapter.teamId}
              setSelectedValue={(value) =>
                setChapter((prev) => ({ ...prev, teamId: value }))
              }
            />
          </div>
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={pagesState.map((p) => p.id)}
            strategy={rectSortingStrategy}
          >
            <div className={styles.reorderGroup}>
              <label className={styles.uploadCard}>
                <input
                  className={styles.hiddenInput}
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFilesChange}
                />
                <span className={styles.uploadIcon}>+</span>
                <span className={styles.uploadText}>Add pages</span>
              </label>
              {pagesState.map((item, index) => (
                <SortablePage key={item.id} item={item} index={index} />
              ))}
            </div>
          </SortableContext>
        </DndContext>

        <button className={styles.submitBtn} onClick={handleAddChapter}>
          Create Chapter
        </button>
      </div>
    </Layout>
  );
}

const ObservedCreateChapter = observer(CreateChapter);
export default ObservedCreateChapter;
