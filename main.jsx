import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { SavedProvider } from "./context/SavedContext.jsx";

// Import Pages
import HomePage from "./pages/HomePage.jsx";
import OpportunityDetailsPage from "./pages/OpportunityDetailsPage.jsx";
import AddOpportunityPage from "./pages/AddOpportunityPage.jsx";
import SavedOpportunitiesPage from "./pages/SavedOpportunitiesPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "opportunity/:id",
        element: <OpportunityDetailsPage />,
      },
      {
        path: "add",
        element: <AddOpportunityPage />,
      },
      {
        path: "saved",
        element: <SavedOpportunitiesPage />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <SavedProvider>
        <RouterProvider router={router} />
      </SavedProvider>
    </ThemeProvider>
  </React.StrictMode>
);
