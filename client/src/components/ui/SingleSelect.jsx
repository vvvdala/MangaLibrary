import Select from "react-select";
import selectStyles from "../../styles/singleSelectStyles";

function SingleSelect({ values = [], selectedValue, setSelectedValue }) {
  const options = values.map((v) => ({
    value: v.Id || v.Value,
    label: v.Name,
  }));

  return (
    <>
      <div>
        <Select
          options={options}
          styles={selectStyles}
          value={options.find((o) => o.value === selectedValue || null)}
          onChange={(selected) => setSelectedValue(selected?.value || null)}
        />
      </div>
    </>
  );
}

export default SingleSelect;
