import { observer } from "mobx-react-lite";
import { Context } from "../../main";
import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MangaInfo from "../../components/manga/MangaInfo";
import ObservedChapters from "../../components/manga/Chapters";
import ObservedComments from "../../components/comments/CommentsList";
import SingleSelect from "../../components/ui/SingleSelect";
import { useRef } from "react";
import toast from "react-hot-toast";
import Layout from "../../components/layout/Layout";
import styles from "./TitlePage.module.css";
import { FiEdit, FiUserPlus } from "react-icons/fi";
import Spinner from "../../components/ui/Spinner";

function TitlePage() {
  const { id } = useParams();
  const { mangaStore, store, translatorStore } = useContext(Context);
  const [activeTab, setActiveTab] = useState("info");
  const [open, setOpen] = useState(false);
  const [activeAddingTeam, setActiveAddingTeam] = useState(false);
  const [selectedTeamId, setSelectedTeamId] = useState(null);
  const [comment, setComment] = useState("");
  const [canAddChapter, setCanAddChapter] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("mangaId", id);
    mangaStore.fetchMangaDetails(id);
    mangaStore.fetchListsNames();
    mangaStore.fetchChapters(id);
    translatorStore.fetchTranslatorTeams();
    translatorStore.fetchUserTeams(store.user.id);
  }, [mangaStore, id]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const manga = mangaStore.selectedManga;
  const chapters = mangaStore.chapters;
  const firstChapterId = chapters.length > 0 ? chapters[0].Id : null;
  const isAuth = store.checkAuth();

  useEffect(() => {
    if (!manga || !manga.translatorTeams) return;
    const result = translatorStore.checkTeam(manga.translatorTeams);
    setCanAddChapter(result);
  }, [manga, translatorStore]);

  if (mangaStore.isLoading || translatorStore.isTeamsLoading || !manga) {
    return <Spinner />;
  }

  const handleClickListItem = async (listId, mangaId) => {
    await mangaStore.addMangaToList(listId, mangaId);
    setOpen(false);
  };

  const handleAddTeamToManga = async () => {
    try {
      await translatorStore.requestAddTeamToManga(
        selectedTeamId,
        manga.Id,
        comment,
      );
      setActiveAddingTeam(false);
      setSelectedTeamId(null);
      setComment("");
      toast.success("Request was send.");
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
      toast.error("Something went wrong!");
    }
  };

  const handleClickRead = () => {
    if (!firstChapterId) {
      toast.error("Title has no chapters.");
    } else {
      navigate(`/chapters/${firstChapterId}`);
    }
  };

  return (
    <Layout>
      <div className={styles.banner}>
        <img
          src={manga.Cover_URL}
          alt={manga.Name}
          className={styles.bannerBg}
        />
        <div className={styles.bannerOverlay}></div>
      </div>

      <div className={styles.pageWrapper}>
        <aside className={styles.sideBar}>
          <div className={styles.coverWrapper}>
            <img
              src={manga.Cover_URL}
              alt={manga.Name}
              className={styles.cover}
            />
            <div
              className={`${styles.coverActions} ${!isAuth ? styles.unauthorized : ""}`}
            >
              <button
                className={`${styles.iconBtn} ${styles.teamBtn}`}
                onClick={() => navigate(`/manga/edit/${manga.Id}`)}
                title="Edit"
              >
                <FiEdit />
              </button>
              <button
                className={`${styles.iconBtn} ${styles.editBtn}`}
                onClick={() => setActiveAddingTeam((prev) => !prev)}
                title="Add team"
              >
                <FiUserPlus />
              </button>
            </div>
          </div>

          <button className={styles.btnPrimary} onClick={handleClickRead}>
            Read
          </button>
          {store.isAuth && (
            <div className={styles.dropdownList} ref={dropdownRef}>
              <button
                className={styles.btnSecondary}
                onClick={() => setOpen((prev) => !prev)}
              >
                {manga.listName || "Add to list"}
              </button>
              {open && (
                <div className={styles.dropdownMenu}>
                  {mangaStore.listsNames.map((listName) => {
                    const isActive = listName.Name === manga.listName;
                    return (
                      <div
                        className={`${styles.dropdownItem} ${listName.Name === manga.listName ? styles.active : ""}`}
                        key={listName.Id}
                        onClick={() =>
                          !isActive &&
                          handleClickListItem(listName.Id, manga.Id)
                        }
                      >
                        {listName.Name}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </aside>

        <main className={styles.content}>
          <h1 className={styles.title}>{manga.Name}</h1>

          <div className={styles.tabs}>
            {["info", "chapters", "comments"].map((tab) => (
              <button
                key={tab}
                className={`${styles.tab} ${
                  activeTab === tab ? styles.tabActive : ""
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === "info"
                  ? "Main"
                  : tab === "chapters"
                    ? "Chapters"
                    : "Comments"}
              </button>
            ))}
          </div>

          <div className={styles.tabContent}>
            {activeTab === "info" && (
              <div>
                <MangaInfo manga={manga} />
                <div className={styles.teamsContainer}>
                  <h3>Translator Teams</h3>
                  <div className={styles.teams}>
                    {manga.translatorTeams.map((team) => (
                      <div
                        onClick={() => navigate(`/translator-teams/${team.Id}`)}
                        key={team.Id}
                        className={styles.teamChip}
                      >
                        <img src={team.Avatar_URL} alt={team.Name} />
                        <span>{team.Name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {activeTab === "chapters" && (
              <ObservedChapters
                mangaStore={mangaStore}
                id={id}
                canAddChapter={canAddChapter}
              />
            )}
            {activeTab === "comments" && <ObservedComments mangaId={id} />}
          </div>
        </main>

        <div
          className={`${styles.metaBlock} ${
            activeTab !== "info" ? styles.metaHidden : ""
          }`}
        >
          <div className={styles.metaRow}>
            <span className={styles.metaLabel}>Type</span>
            <span className={styles.badge}>{manga.typeOfTitle?.Type}</span>
          </div>
          <div className={styles.metaRow}>
            <span className={styles.metaLabel}>Translation Status</span>
            <span className={styles.metaValue}>
              {manga.translationStatus.Status}
            </span>
          </div>
          <div className={styles.metaRow}>
            <span className={styles.metaLabel}>Release Status</span>
            <span className={styles.metaValue}>
              {manga.releaseStatus.Status}
            </span>
          </div>
          {manga.author && (
            <div className={styles.metaRow}>
              <span className={styles.metaLabel}>Author</span>
              <span className={styles.metaValue}>{manga.author.Pseudonym}</span>
            </div>
          )}
        </div>
      </div>
      {activeAddingTeam && (
        <div
          className={styles.modalOverlay}
          onClick={() => setActiveAddingTeam(false)}
        >
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>Add translator team</h3>
              <button
                className={styles.closeBtn}
                onClick={() => setActiveAddingTeam(false)}
              >
                ✕
              </button>
            </div>

            <SingleSelect
              values={translatorStore.allTeams}
              selectedValue={selectedTeamId}
              setSelectedValue={setSelectedTeamId}
            />

            <textarea
              className={styles.textarea}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Enter the comment..."
            />

            <div className={styles.modalFooter}>
              <button
                className={styles.btnSecondary}
                onClick={() => setActiveAddingTeam(false)}
              >
                Cancel
              </button>
              <button
                className={styles.btnPrimary}
                onClick={handleAddTeamToManga}
              >
                Send request
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}

const ObservedTitlePage = observer(TitlePage);
export default ObservedTitlePage;
