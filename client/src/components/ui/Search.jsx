import { useState } from "react";
import styles from "./Search.module.css";

function Search({ mangaStore }) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <>
      <div className={styles.searchbar}>
        <input
          type="text"
          value={searchQuery}
          onChange={handleChange}
          placeholder="Search..."
        />
        <button
          className={styles.searchBtn}
          onClick={() => mangaStore.setFilter("search", searchQuery)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85zm-5.242 0a5 5 0 1 1 0-10 5 5 0 0 1 0 10z" />
          </svg>
        </button>
      </div>
    </>
  );
}

export default Search;
