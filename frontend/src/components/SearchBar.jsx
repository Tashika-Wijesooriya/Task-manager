import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [term, setTerm] = useState("");

  const handleChange = (e) => {
    setTerm(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <input
      type="text"
      placeholder="Search tasks..."
      value={term}
      onChange={handleChange}
      className="search-bar"
    />
  );
};

export default SearchBar;
