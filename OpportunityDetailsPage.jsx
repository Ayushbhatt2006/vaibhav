import React from "react";
import { useParams, Link } from "react-router-dom";
import { opportunities } from "../data/dummyData";
import {
  FaBuilding,
  FaCalendarAlt,
  FaTag,
  FaExternalLinkAlt,
  FaArrowLeft,
  FaBookmark,
  FaRegBookmark,
} from "react-icons/fa";
import { useSaved } from "../context/SavedContext";

const OpportunityDetailsPage = () => {
  const { id } = useParams();
  const { isSaved, toggleSave } = useSaved();
  const opportunity = opportunities.find((opp) => opp.id === parseInt(id));

  if (!opportunity) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold mb-4">Opportunity Not Found</h2>
        <Link to="/" className="text-primary hover:underline">
          Go back to Home
        </Link>
      </div>
    );
  }

  const {
    title,
    organization,
    type,
    longDescription,
    tags,
    deadline,
    applyLink,
  } = opportunity;
  const isSavedStatus = isSaved(opportunity.id);

  const getTagColor = (type) => {
    switch (type.toLowerCase()) {
      case "internship":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "job":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      // ... add other cases
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary-light mb-6 transition-colors"
      >
        <FaArrowLeft />
        Back to opportunities
      </Link>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-8 md:p-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between md:items-center mb-6">
            <span
              className={`text-sm font-semibold px-3 py-1 rounded-full ${getTagColor(
                type
              )}`}
            >
              {type}
            </span>
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <button
                onClick={() => toggleSave(opportunity.id)}
                className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary-light transition-colors"
              >
                {isSavedStatus ? (
                  <FaBookmark className="text-primary" />
                ) : (
                  <FaRegBookmark />
                )}
                {isSavedStatus ? "Saved" : "Save"}
              </button>
              <a
                href={applyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white font-semibold rounded-lg shadow-md hover:bg-primary-dark transition-all"
              >
                Apply Now <FaExternalLinkAlt size={14} />
              </a>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {title}
          </h1>

          <div className="flex flex-col md:flex-row md:items-center gap-x-6 gap-y-3 text-gray-600 dark:text-gray-400 mb-6">
            <div className="flex items-center">
              <FaBuilding className="mr-2 text-primary" />
              <span className="font-medium">{organization}</span>
            </div>
            <div className="flex items-center text-red-600 dark:text-red-400">
              <FaCalendarAlt className="mr-2" />
              <span className="font-medium">
                Deadline: {new Date(deadline).toLocaleDateString()}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
            <p>{longDescription}</p>
          </div>

          {/* Tags */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-3 flex items-center">
              <FaTag className="mr-2 text-primary" />
              Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpportunityDetailsPage;
