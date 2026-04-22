const selectStyles = {
  control: (base, state) => ({
    ...base,
    background: "#ffffff08",
    border: `1px solid ${state.isFocused ? "var(--color-accent)" : "#ffffff15"}`,
    borderRadius: "8px",
    boxShadow: "none",
    padding: "2px 4px",
    cursor: "pointer",
    "&:hover": {
      borderColor: "var(--color-accent)",
    },
  }),
  menu: (base) => ({
    ...base,
    background: "var(--color-surface)",
    border: "1px solid #ffffff15",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 8px 32px #00000060",
  }),
  menuList: (base) => ({
    ...base,
    padding: "4px",
  }),
  option: (base, state) => ({
    ...base,
    background: state.isSelected
      ? "var(--color-accent)"
      : state.isFocused
        ? "#ffffff0f"
        : "transparent",
    color: "var(--color-text)",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  }),
  singleValue: (base) => ({
    ...base,
    color: "var(--color-text)",
    fontSize: "14px",
  }),
  placeholder: (base) => ({
    ...base,
    color: "var(--color-muted)",
    fontSize: "14px",
  }),
  input: (base) => ({
    ...base,
    color: "var(--color-text)",
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
  dropdownIndicator: (base) => ({
    ...base,
    color: "var(--color-muted)",
    "&:hover": { color: "var(--color-text)" },
  }),
};

export default selectStyles;
