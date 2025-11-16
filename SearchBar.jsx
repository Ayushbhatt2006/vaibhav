import React from "react";
import { FaSearch } from "react-icons/fa";

const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="relative w-full">
      <input
        type="text"
        placeholder="Search for opportunities, organizations, tags..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full px-4 py-3 pl-12 rounded-lg shadow-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-light"
      />
      <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
    </div>
  );
};

export default SearchBar;
