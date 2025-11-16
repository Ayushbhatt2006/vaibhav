import React, { createContext, useState, useEffect, useContext } from "react";

const SavedContext = createContext();

export const SavedProvider = ({ children }) => {
  const [savedItems, setSavedItems] = useState(() => {
    const saved = localStorage.getItem("savedOpportunities");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("savedOpportunities", JSON.stringify(savedItems));
  }, [savedItems]);

  const addSaved = (id) => {
    if (!savedItems.includes(id)) {
      setSavedItems([...savedItems, id]);
    }
  };

  const removeSaved = (id) => {
    setSavedItems(savedItems.filter((itemId) => itemId !== id));
  };

  const isSaved = (id) => {
    return savedItems.includes(id);
  };

  const toggleSave = (id) => {
    if (isSaved(id)) {
      removeSaved(id);
    } else {
      addSaved(id);
    }
  };

  return (
    <SavedContext.Provider value={{ savedItems, toggleSave, isSaved }}>
      {children}
    </SavedContext.Provider>
  );
};

export const useSaved = () => useContext(SavedContext);
