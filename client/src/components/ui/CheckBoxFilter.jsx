import styles from "./CheckBoxFilter.module.css";

function CheckBoxFilter({ filters, selectedFilters, setSelectedFilters }) {
  const handleChange = (value) => {
    if (selectedFilters.includes(value)) {
      setSelectedFilters(selectedFilters.filter((v) => v !== value));
    } else {
      setSelectedFilters([...selectedFilters, value]);
    }
  };
  return (
    <>
      <div className={styles.container}>
        {filters.map((filter) => (
          <label key={filter} className={styles.label}>
            <input
              type="checkbox"
              checked={selectedFilters.includes(filter)}
              onChange={() => handleChange(filter)}
            />
            {filter}
          </label>
        ))}
      </div>
    </>
  );
}

export default CheckBoxFilter;
