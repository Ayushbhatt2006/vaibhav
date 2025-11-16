import React, { useState, useEffect } from 'react';

// --- Global Constants ---
// CRITICAL FIX: The original URL was incorrect.
// Replaced "https.json-placeholder.api.com/" with the correct API endpoint.
const url = 'https://course-api.com/react-tours-project';

// --- Child Components (Merged into one file) ---

/**
 * 1. Loading Component
 * Displays a simple loading message while fetching data.
 */
const Loading = () => {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <h1 className="text-4xl font-bold text-gray-800">Loading...</h1>
    </div>
  );
};

/**
 * 2. Tour Component
 * Displays a single tour item.
 * Manages its own "read more" state.
 */
const Tour = ({ id, image, info, price, name, removeTour }) => {
  const [readMore, setReadMore] = useState(false);

  return (
    <article className="bg-white rounded-lg shadow-xl overflow-hidden my-4 transition-shadow duration-300 hover:shadow-2xl">
      <img src={image} alt={name} className="w-full h-64 object-cover" />
      
      <footer className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-xl font-bold text-gray-900">{name}</h4>
          <h4 className="text-lg font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-md">
            ${price}
          </h4>
        </div>
        
        <p className="text-gray-700 leading-relaxed">
          {readMore ? info : `${info.substring(0, 200)}...`}
          <button 
            className="text-blue-500 font-semibold ml-2" 
            onClick={() => setReadMore(!readMore)}
          >
            {readMore ? 'Show Less' : 'Read More'}
          </button>
        </p>
        
        <button 
          className="block w-full mt-6 py-2 px-4 text-red-600 font-semibold border-2 border-red-500 rounded-lg transition-colors duration-300 hover:bg-red-500 hover:text-white"
          onClick={() => removeTour(id)}
        >
          Not Interested
        </button>
      </footer>
    </article>
  );
};

/**
 * 3. Tours Component
 * Displays a list of Tour components.
 */
const Tours = ({ tours, removeTour }) => {
  return (
    <section className="max-w-6xl mx-auto px-4">
      <div className="text-center my-12">
        <h2 className="text-4xl font-bold text-gray-900">Our Tours</h2>
        <div className="w-24 h-1 bg-blue-500 mx-auto mt-2"></div>
      </div>
      
      {/* Grid layout for tours */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {tours.map((tour) => {
          return <Tour key={tour.id} {...tour} removeTour={removeTour} />;
        })}
      </div>
    </section>
  );
};


/**
 * 4. Main App Component
 * This is the default export.
 * It manages the main state (loading, tours) and data fetching.
 */
export default function App() {
  const [loading, setLoading] = useState(true);
  const [tours, setTours] = useState([]);

  // Function to remove a tour (passed down to Tour component)
  const removeTour = (id) => {
    const newTours = tours.filter((tour) => tour.id !== id);
    setTours(newTours);
  };

  // Function to fetch tours from the API
  const fetchTours = async () => {
    setLoading(true); // Show loading screen
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const tours = await response.json();
      setLoading(false);
      setTours(tours);
    } catch (error) {
      setLoading(false);
      console.error("Error fetching tours:", error);
      // You could set an error state here to show the user
    }
  };

  // Fetch tours on initial component mount
  useEffect(() => {
    fetchTours();
  }, []); // Empty dependency array means this runs only once

  // --- Render Logic ---

  // 1. Show Loading state
  if (loading) {
    return (
      <main className="bg-gray-100 min-h-screen">
        <Loading />
      </main>
    );
  }

  // 2. Show "No Tours Left" state
  if (tours.length === 0) {
    return (
      <main className="bg-gray-100 min-h-screen flex justify-center items-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">No Tours Left</h2>
          <button 
            className="mt-4 bg-blue-500 text-white py-2 px-6 rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-300"
            onClick={() => fetchTours()} // Re-fetch all tours
          >
            Refresh
          </button>
        </div>
      </main>
    );
  }

  // 3. Show main Tours list
  return (
    <main className="bg-gray-100 min-h-screen py-12">
      <Tours tours={tours} removeTour={removeTour} />
    </main>
  );
}