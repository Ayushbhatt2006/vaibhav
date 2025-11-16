import React from "react";
import { useSaved } from "../context/SavedContext";
import { opportunities as allOpportunities } from "../data/dummyData";
import OpportunityCard from "../components/OpportunityCard";
import { FaBookmark } from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const SavedOpportunitiesPage = () => {
  const { savedItems } = useSaved();

  const savedOpportunities = allOpportunities.filter((opp) =>
    savedItems.includes(opp.id)
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-8 flex items-center justify-center gap-2">
        <FaBookmark className="text-primary" />
        Saved Opportunities
      </h1>

      {savedOpportunities.length > 0 ? (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {savedOpportunities.map((opp) => (
            <OpportunityCard key={opp.id} opportunity={opp} />
          ))}
        </motion.div>
      ) : (
        <div className="text-center text-gray-600 dark:text-gray-400 py-20">
          <p className="text-xl mb-4">
            You haven't saved any opportunities yet.
          </p>
          <Link to="/" className="text-primary font-semibold hover:underline">
            Browse Opportunities
          </Link>
        </div>
      )}
    </div>
  );
};

export default SavedOpportunitiesPage;
