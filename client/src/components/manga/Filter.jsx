import { useState } from "react";
import CheckBoxFilter from "../ui/CheckBoxFilter";
import styles from "./Filter.module.css";

function Filter({ mangaStore }) {
  const { genres, tags, typeOfTitles, translationStatuses, releaseStatuses } =
    mangaStore.filtersFromDb;
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedTranslations, setSelectedTranslations] = useState([]);
  const [selectedReleases, setSelectedReleases] = useState([]);

  const applyFilters = () => {
    mangaStore.setFilter("genres", selectedGenres);
    mangaStore.setFilter("tags", selectedTags);
    mangaStore.setFilter("typeOfTitle", selectedTypes);
    mangaStore.setFilter("translationStatus", selectedTranslations);
    mangaStore.setFilter("releaseStatus", selectedReleases);
  };

  return (
    <>
      <div className={styles.filtersContainer}>
        <div className={styles.filters}>
          <h3>Type</h3>
          <CheckBoxFilter
            filters={typeOfTitles || []}
            selectedFilters={selectedTypes}
            setSelectedFilters={setSelectedTypes}
          />

          <h3>Release status</h3>
          <CheckBoxFilter
            filters={releaseStatuses || []}
            selectedFilters={selectedReleases}
            setSelectedFilters={setSelectedReleases}
          />

          <h3>Translation status</h3>
          <CheckBoxFilter
            filters={translationStatuses || []}
            selectedFilters={selectedTranslations}
            setSelectedFilters={setSelectedTranslations}
          />

          <h3>Genres</h3>
          <CheckBoxFilter
            filters={genres || []}
            selectedFilters={selectedGenres}
            setSelectedFilters={setSelectedGenres}
          />

          <h3>Tags</h3>
          <CheckBoxFilter
            filters={tags || []}
            selectedFilters={selectedTags}
            setSelectedFilters={setSelectedTags}
          />
        </div>
        <button className={styles.applyBtn} onClick={() => applyFilters()}>
          Apply
        </button>
      </div>
    </>
  );
}

export default Filter;
