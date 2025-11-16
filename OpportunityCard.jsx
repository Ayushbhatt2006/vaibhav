import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaBookmark,
  FaRegBookmark,
  FaCalendarAlt,
  FaBuilding,
} from "react-icons/fa";
import { useSaved } from "../context/SavedContext";

const OpportunityCard = ({ opportunity }) => {
  const { id, title, organization, type, deadline, tags } = opportunity;
  const { isSaved, toggleSave } = useSaved();

  const getTagColor = (type) => {
    switch (type.toLowerCase()) {
      case "internship":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "job":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "hackathon":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
      case "challenge":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "scholarship":
        return "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -5,
        boxShadow:
          "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      }}
      transition={{ duration: 0.2 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col h-full"
    >
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-3">
          <span
            className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${getTagColor(
              type
            )}`}
          >
            {type}
          </span>
          <button
            onClick={() => toggleSave(id)}
            className="text-gray-400 hover:text-primary dark:hover:text-primary-light transition-colors"
          >
            {isSaved(id) ? (
              <FaBookmark size={18} className="text-primary" />
            ) : (
              <FaRegBookmark size={18} />
            )}
          </button>
        </div>

        <Link to={`/opportunity/${id}`}>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 hover:text-primary dark:hover:text-primary-light transition-colors">
            {title}
          </h3>
        </Link>

        <div className="flex items-center text-gray-600 dark:text-gray-400 mb-4 text-sm">
          <FaBuilding className="mr-2" />
          <span>{organization}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-6 py-4">
        <div className="flex items-center text-sm text-red-600 dark:text-red-400">
          <FaCalendarAlt className="mr-2" />
          <strong>Deadline:</strong>
          <span className="ml-1">
            {new Date(deadline).toLocaleDateString()}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default OpportunityCard;
