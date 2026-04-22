import { Context } from "../../main";
import { observer } from "mobx-react-lite";
import { useContext, useEffect } from "react";
import Filter from "./Filter";
import Search from "../ui/Search";
import { useNavigate } from "react-router-dom";
import styles from "./Catalog.module.css";
import SkeletonCard from "../ui/SkeletonCard";

function Catalog() {
  const { mangaStore, store } = useContext(Context);
  const navigate = useNavigate();

  useEffect(() => {
    mangaStore.fetchMangas();
    mangaStore.fetchFilters();
  }, [mangaStore]);

  // if (mangaStore.isLoading) {
  //   return <div>Loading...</div>;
  // }

  return (
    <>
      <div className={styles.searchbarContainer}>
        <Search mangaStore={mangaStore} />
      </div>

      <div className={styles.pageWrapper}>
        <div className={styles.catalog}>
          {mangaStore.isLoading
            ? Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)
            : mangaStore.filteredMangas.map((manga) => (
                <div
                  key={manga.Id}
                  className={styles.mangaCard}
                  onClick={() => navigate(`manga/${manga.Id}`)}
                >
                  <img src={manga.Cover_URL} alt={manga.Name} />
                  {store.isAuth && (
                    <span className={styles.listName}>{manga.listName}</span>
                  )}
                  <h3>{manga.Name}</h3>
                  <p>{manga.typeOfTitle.Type}</p>
                </div>
              ))}
          {!mangaStore.filteredMangas.length && (
            <span className={styles.emptyText}>No results.</span>
            // <div className={styles.empty}>

            // </div>
          )}
        </div>
        <div className={styles.filtersContainer}>
          <Filter mangaStore={mangaStore} />
        </div>
      </div>
    </>
  );
}

const ObservedCatalog = observer(Catalog);
export default ObservedCatalog;
