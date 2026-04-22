import { useContext, useEffect, useState } from "react";
import { Context } from "../../main";
import { observer } from "mobx-react-lite";
import MultiSelect from "../../components/ui/MultiSelect";
import SingleSelect from "../../components/ui/SingleSelect";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import styles from "./FormMangaPage.module.css";
import Layout from "../../components/layout/Layout";
import Spinner from "../../components/ui/Spinner";

function FormMangaPage() {
  const { id: mangaId } = useParams();
  const isEdit = !!mangaId;
  const { mangaStore } = useContext(Context);
  const [manga, setManga] = useState({
    name: "",
    description: "",
    authorId: null,
    typeOfTitleId: null,
    translationStatusId: null,
    releaseStatusId: null,
    genreIds: [],
    tagIds: [],
    cover: null,
    comment: "",
  });
  const {
    genres,
    tags,
    typeOfTitles,
    translationStatuses,
    releaseStatuses,
    authors,
  } = mangaStore.mangaCharacteristics || {};
  const [coverPreview, setCoverPreview] = useState(null);

  useEffect(() => {
    mangaStore.fetchMangaCharacteristics();
  }, [mangaStore]);

  useEffect(() => {
    if (isEdit) mangaStore.fetchMangaDetails(mangaId);
  }, [mangaStore, mangaId, isEdit]);

  useEffect(() => {
    const data = mangaStore.selectedManga;
    if (isEdit && data) {
      setManga({
        name: data.Name || "",
        description: data.Description || "",
        authorId: data.Author_Id || null,
        typeOfTitleId: data.TypeOfTitle_Id || null,
        translationStatusId: data.TranslationStatus_Id || null,
        releaseStatusId: data.ReleaseStatus_Id || null,
        genreIds: (data.genres || []).map((g) => g.Id),
        tagIds: (data.tags || []).map((t) => t.Id),
        cover: data.Cover_URL || null,
        comment: data.Comment || "",
      });
    }
  }, [mangaStore]);

  if (mangaStore.isLoading || !mangaStore.mangaCharacteristics) {
    return <Spinner />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setManga((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreateManga = async () => {
    try {
      const formData = new FormData();
      formData.append("name", manga.name);
      formData.append("description", manga.description);
      formData.append("authorId", manga.authorId);
      formData.append("typeOfTitleId", manga.typeOfTitleId);
      formData.append("translationStatusId", manga.translationStatusId);
      formData.append("releaseStatusId", manga.releaseStatusId);
      formData.append("cover", manga.cover);
      formData.append("comment", manga.comment);
      manga.genreIds.forEach((id) => {
        formData.append("genreIds[]", Number(id));
      });
      manga.tagIds.forEach((id) => {
        formData.append("tagIds[]", Number(id));
      });

      if (!isEdit) {
        await mangaStore.createManga(formData);
      } else {
        await mangaStore.editManga(mangaId, formData);
      }

      setManga({
        name: "",
        description: "",
        authorId: null,
        typeOfTitleId: null,
        translationStatusId: null,
        releaseStatusId: null,
        genreIds: [],
        tagIds: [],
        cover: null,
        comment: "",
      });
      toast.success("Request was send.");
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
      toast.error("Something went wrong while creating the team.");
    }
  };

  return (
    <Layout>
      <div className={styles.page}>
        <div className={styles.coverSection}>
          <div className={styles.fileInputWrapper}>
            <span className={styles.label}>Cover</span>
            <input
              className={styles.fileInput}
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  setManga((prev) => ({ ...prev, cover: file }));
                  setCoverPreview(URL.createObjectURL(file));
                }
              }}
            />
          </div>

          {(coverPreview || (isEdit && typeof manga.cover === "string")) && (
            <img
              className={styles.coverPreview}
              src={coverPreview || manga.cover}
              alt="Cover preview"
            />
          )}
        </div>

        <div className={styles.section}>
          <label className={styles.label}>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Name"
            className={styles.input}
            value={manga.name}
            onChange={handleChange}
          />
        </div>

        <div className={styles.section}>
          <label className={styles.label}>Description</label>
          <textarea
            className={styles.textarea}
            name="description"
            placeholder="Description"
            value={manga.description}
            onChange={handleChange}
          />
        </div>

        <div className={styles.section}>
          <label className={styles.label}>Author</label>
          <SingleSelect
            values={authors}
            selectedValue={manga.authorId}
            setSelectedValue={(value) =>
              setManga((prev) => ({ ...prev, authorId: value }))
            }
          />
        </div>

        <div className={styles.section}>
          <label className={styles.label}></label>
        </div>

        <div className={styles.section}>
          <label className={styles.label}>Type of title</label>
          <SingleSelect
            values={typeOfTitles}
            selectedValue={manga.typeOfTitleId}
            setSelectedValue={(value) =>
              setManga((prev) => ({ ...prev, typeOfTitleId: value }))
            }
          />
        </div>

        <div className={styles.section}>
          <label className={styles.label}>Translation status</label>
          <SingleSelect
            values={translationStatuses}
            selectedValue={manga.translationStatusId}
            setSelectedValue={(value) =>
              setManga((prev) => ({ ...prev, translationStatusId: value }))
            }
          />
        </div>

        <div className={styles.section}>
          <label className={styles.label}>Release status</label>
          <SingleSelect
            values={releaseStatuses}
            selectedValue={manga.releaseStatusId}
            setSelectedValue={(value) =>
              setManga((prev) => ({ ...prev, releaseStatusId: value }))
            }
          />
        </div>

        <div className={styles.section}>
          <label className={styles.label}>Tags</label>
          <MultiSelect
            values={tags}
            selectedValues={manga.tagIds}
            setSelectedValues={(value) =>
              setManga((prev) => ({ ...prev, tagIds: value }))
            }
          />
        </div>

        <div className={styles.section}>
          <label className={styles.label}>Genres</label>
          <MultiSelect
            values={genres}
            selectedValues={manga.genreIds}
            setSelectedValues={(value) =>
              setManga((prev) => ({ ...prev, genreIds: value }))
            }
          />
        </div>

        <div className={styles.section}>
          <label className={styles.label}>Comment</label>
          <textarea
            className={styles.textarea}
            name="comment"
            placeholder="Type comment here..."
            value={manga.comment}
            onChange={handleChange}
          />
        </div>

        <button className={styles.submitBtn} onClick={handleCreateManga}>
          {isEdit ? "Update" : "Create"}
        </button>
      </div>
    </Layout>
  );
}

const ObservedFormMangaPage = observer(FormMangaPage);
export default ObservedFormMangaPage;
