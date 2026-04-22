import { observer } from "mobx-react-lite";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Lists.module.css";

function Lists({ mangaStore }) {
  const [selectedListId, setSelectedListId] = useState(null);
  const [isActiveListSettings, setIsActiveListSettings] = useState(false);
  const [isActiveAddingList, setIsActiveAddingList] = useState(false);
  const [editingListId, setEditingListId] = useState(null);
  const [editingNameList, setEditingNameList] = useState("");
  const [nameList, setNameList] = useState("");
  const [openId, setOpenId] = useState(null);
  const dropdownRef = useRef(null);
  const selectedList = mangaStore.listsNames.find(
    (list) => list.Id === selectedListId,
  );

  const navigate = useNavigate();

  useEffect(() => {
    mangaStore.fetchListsNames();
  }, [mangaStore]);

  useEffect(() => {
    if (!selectedListId) return;
    mangaStore.fetchListContent(selectedListId);
  }, [mangaStore, selectedListId]);

  useEffect(() => {
    setSelectedListId(null);
    mangaStore.clearListContent();
  }, [mangaStore]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleStartEdit = (id, name) => {
    setEditingListId(id);
    setEditingNameList(name);
  };

  const handleSaveEdit = () => {
    mangaStore.editList(editingListId, editingNameList);
    setEditingListId(null);
    setEditingNameList("");
  };

  const handleCancelEdit = () => {
    setEditingListId(null);
    setEditingNameList("");
  };

  const handleDeleteList = (id) => {
    mangaStore.deleteList(id);
  };

  const handleAddList = async () => {
    if (!nameList.trim()) return;
    await mangaStore.addList(nameList);
    setNameList("");
    setIsActiveAddingList(false);
  };

  const handleClickListItem = async (listId, mangaId) => {
    await mangaStore.addMangaToList(listId, mangaId);
    setOpenId(null);
  };

  if (mangaStore.isLoadingListsName) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <div className={styles.header}>
        <select
          className={styles.select}
          value={selectedListId ?? ""}
          onChange={(e) => setSelectedListId(Number(e.target.value))}
        >
          <option value="" disabled>
            Choose a list
          </option>
          {mangaStore.listsNames.map((l) => (
            <option key={l.Id} value={l.Id}>
              {l.Name}
            </option>
          ))}
        </select>
        <button
          className={styles.editBtn}
          onClick={() => setIsActiveListSettings(true)}
        >
          Edit lists
        </button>
      </div>

      <div className={styles.grid}>
        {selectedListId === null && (
          <p className={styles.empty}>Please select a list</p>
        )}
        {selectedListId !== null && mangaStore.listContent.length === 0 && (
          <p className={styles.empty}>No titles in this list</p>
        )}
        {mangaStore.listContent.map((content) => (
          <div
            key={content.Id}
            className={styles.card}
            onClick={() => navigate(`/manga/${content.MangaId}`)}
          >
            <img
              className={styles.cardCover}
              src={content.Cover}
              alt={content.MangaName}
            />

            <div className={styles.cardInfo}>
              <h3 className={styles.cardTitle}>{content.MangaName}</h3>
              <div className={styles.listDropdown} ref={dropdownRef}>
                <button
                  className={styles.listDropdownBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenId(
                      openId === content.MangaId ? null : content.MangaId,
                    );
                  }}
                >
                  {selectedList?.Name}
                </button>
                {openId === content.MangaId && (
                  <div className={styles.listDropdownMenu}>
                    {mangaStore.listsNames.map((listName) => (
                      <div
                        key={listName.Id}
                        className={`${styles.listDropdownItem} ${listName.Id === selectedListId ? styles.active : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (listName.Id !== selectedListId)
                            handleClickListItem(listName.Id, content.MangaId);
                        }}
                      >
                        {listName.Name}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {isActiveListSettings && (
        <div
          className={styles.modalOverlay}
          onClick={() => setIsActiveListSettings(false)}
        >
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>Edit lists</h3>
              <button
                className={styles.closeBtn}
                onClick={() => setIsActiveListSettings(false)}
              >
                ✕
              </button>
            </div>

            {mangaStore.listsNames.map((listName) => (
              <div key={listName.Id} className={styles.listRow}>
                {editingListId === listName.Id ? (
                  <>
                    <input
                      className={styles.input}
                      value={editingNameList}
                      onChange={(e) => setEditingNameList(e.target.value)}
                    />
                    <button
                      className={styles.btnPrimary}
                      onClick={handleSaveEdit}
                    >
                      Ok
                    </button>
                    <button
                      className={styles.btnSecondary}
                      onClick={handleCancelEdit}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <span className={styles.listRowName}>{listName.Name}</span>
                    <button
                      className={styles.btnSecondary}
                      onClick={() =>
                        handleStartEdit(listName.Id, listName.Name)
                      }
                    >
                      Edit
                    </button>
                    <button
                      className={styles.btnDanger}
                      onClick={() => handleDeleteList(listName.Id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            ))}

            {isActiveAddingList ? (
              <div className={styles.addListRow}>
                <input
                  className={styles.input}
                  value={nameList}
                  onChange={(e) => setNameList(e.target.value)}
                  placeholder="List name..."
                />
                <button className={styles.btnPrimary} onClick={handleAddList}>
                  Add
                </button>
              </div>
            ) : (
              <button
                className={styles.btnSecondary}
                onClick={() => setIsActiveAddingList(true)}
              >
                + Add new list
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}

const ObservedLists = observer(Lists);
export default ObservedLists;
