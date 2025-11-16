import React, { useState, useMemo } from "react";
import { opportunities as allOpportunities } from "../data/dummyData";
import OpportunityCard from "../components/OpportunityCard";
import FilterSidebar from "../components/FilterSidebar";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import { motion, AnimatePresence } from "framer-motion";

const ITEMS_PER_PAGE = 6;

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedFilters, setSelectedFilters] = useState({});

  const filteredOpportunities = useMemo(() => {
    let opportunities = allOpportunities;

    // Apply category filters
    const activeFilters = Object.keys(selectedFilters).filter(
      (key) => selectedFilters[key]
    );
    if (activeFilters.length > 0) {
      opportunities = opportunities.filter((opp) =>
        activeFilters.includes(opp.type)
      );
    }

    // Apply search filter
    if (searchTerm) {
      opportunities = opportunities.filter(
        (opp) =>
          opp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          opp.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
          opp.tags.some((tag) =>
            tag.toLowerCase().includes(searchTerm.toLowerCase())
          )
      );
    }

    return opportunities;
  }, [searchTerm, selectedFilters]);

  // Pagination logic
  const totalPages = Math.ceil(filteredOpportunities.length / ITEMS_PER_PAGE);
  const currentOpportunities = filteredOpportunities.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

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
    <div className="flex flex-col md:flex-row gap-8">
      {/* Filters */}
      <FilterSidebar
        selectedFilters={selectedFilters}
        onFilterChange={setSelectedFilters}
      />

      {/* Main Content */}
      <div className="flex-1">
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

        {/* Opportunities Grid */}
        <motion.div
          key={currentPage} // Re-trigger animation on page change
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8"
        >
          <AnimatePresence>
            {currentOpportunities.length > 0 ? (
              currentOpportunities.map((opp) => (
                <OpportunityCard key={opp.id} opportunity={opp} />
              ))
            ) : (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-gray-600 dark:text-gray-400 lg:col-span-2 py-12"
              >
                No opportunities found matching your criteria.
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
};

export default HomePage;
