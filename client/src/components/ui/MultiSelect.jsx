import styles from "./CheckBoxFilter.module.css";

function MultiSelect({ values = [], selectedValues, setSelectedValues }) {
  const handleChange = (id) => {
    if (selectedValues.includes(id)) {
      setSelectedValues(selectedValues.filter((v) => v !== id));
    } else {
      setSelectedValues([...selectedValues, id]);
    }
  };

  return (
    <div className={styles.container}>
      {values.map((item) => (
        <label key={item.Id} className={styles.label}>
          <input
            type="checkbox"
            checked={selectedValues.includes(item.Id)}
            onChange={() => handleChange(item.Id)}
          />
          {item.Name}
        </label>
      ))}
    </div>
  );
}

export default MultiSelect;
