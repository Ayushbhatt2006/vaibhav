import React from "react";
import { FaFilter } from "react-icons/fa";

const categories = [
  "Internship",
  "Job",
  "Hackathon",
  "Challenge",
  "Scholarship",
];

const FilterSidebar = ({ selectedFilters, onFilterChange }) => {
  const handleFilterChange = (category) => {
    const newFilters = { ...selectedFilters };
    newFilters[category] = !newFilters[category];
    onFilterChange(newFilters);
  };

  return (
    <aside className="w-full md:w-64 lg:w-72 md:sticky top-24 h-full">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
        <h3 className="text-xl font-bold mb-4 flex items-center">
          <FaFilter className="mr-2 text-primary" />
          Filter by Category
        </h3>
        <div className="space-y-3">
          {categories.map((category) => (
            <label
              key={category}
              className="flex items-center space-x-3 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedFilters[category] || false}
                onChange={() => handleFilterChange(category)}
                className="h-5 w-5 rounded text-primary border-gray-300 dark:border-gray-600 focus:ring-primary dark:bg-gray-700 dark:focus:ring-offset-gray-800"
              />
              <span className="text-gray-700 dark:text-gray-300">
                {category}
              </span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;
